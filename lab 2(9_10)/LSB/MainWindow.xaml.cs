using Microsoft.Win32;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Windows;
using System.Windows.Media.Imaging;


// НЕ додаємо using System.Windows.Media — щоб не було конфлікту Color

namespace LSB
{
    public partial class MainWindow : Window
    {
        private System.Drawing.Bitmap? bmp1;
        private System.Drawing.Bitmap? bmp2;

        public MainWindow()
        {
            InitializeComponent();
        }

        private void BtnLoad_Click(object sender, RoutedEventArgs e)
        {
            OpenFileDialog ofd = new OpenFileDialog();
            ofd.Filter = "Images|*.png;*.bmp";

            if (ofd.ShowDialog() == true)
            {
                try
                {
                    BitmapImage wpfBmp = new BitmapImage();
                    wpfBmp.BeginInit();
                    wpfBmp.UriSource = new Uri(ofd.FileName);
                    wpfBmp.CacheOption = BitmapCacheOption.OnLoad;
                    wpfBmp.EndInit();

                    FormatConvertedBitmap converted = new FormatConvertedBitmap(
                        wpfBmp,
                        System.Windows.Media.PixelFormats.Bgra32,
                        null, 0);

                    int width = converted.PixelWidth;
                    int height = converted.PixelHeight;
                    int stride = width * 4;
                    byte[] pixelData = new byte[height * stride];
                    converted.CopyPixels(pixelData, stride, 0);

                    bmp1 = new System.Drawing.Bitmap(width, height,
                        System.Drawing.Imaging.PixelFormat.Format32bppArgb);

                    for (int y = 0; y < height; y++)
                        for (int x = 0; x < width; x++)
                        {
                            int i = y * stride + x * 4;
                            byte b = pixelData[i];
                            byte g = pixelData[i + 1];
                            byte r = pixelData[i + 2];
                            byte a = pixelData[i + 3];
                            bmp1.SetPixel(x, y, System.Drawing.Color.FromArgb(a, r, g, b));
                        }

                    bmp2 = null;
                    OriginalImage.Source = BitmapToImageSource(bmp1);
                    StegoImage.Source = null;
                    MessageTextBox.Clear();
                }
                catch (Exception ex)
                {
                    MessageBox.Show("Не вдалось завантажити: " + ex.Message);
                }
            }
        }

        private void BtnHide_Click(object sender, RoutedEventArgs e)
        {
            if (bmp1 == null || MessageTextBox.Text == "")
            {
                MessageBox.Show("Помилка");
                return;
            }

            // Додаємо \0 в кінці щоб Extract знав де зупинитись
            byte[] textBytes = Encoding.UTF8.GetBytes(MessageTextBox.Text + "\0");
            bmp2 = new System.Drawing.Bitmap(bmp1);

            int byteIndex = 0;
            int bitIndex = 0;

            for (int y = 0; y < bmp2.Height && byteIndex < textBytes.Length; y++)
            {
                for (int x = 0; x < bmp2.Width && byteIndex < textBytes.Length; x++)
                {
                    System.Drawing.Color pixel = bmp2.GetPixel(x, y);
                    int r = pixel.R, g = pixel.G, b = pixel.B;

                    r = (r & ~1) | ((textBytes[byteIndex] >> bitIndex) & 1);
                    bitIndex++;
                    if (bitIndex == 8) { bitIndex = 0; byteIndex++; }

                    if (byteIndex < textBytes.Length)
                    {
                        g = (g & ~1) | ((textBytes[byteIndex] >> bitIndex) & 1);
                        bitIndex++;
                        if (bitIndex == 8) { bitIndex = 0; byteIndex++; }
                    }

                    if (byteIndex < textBytes.Length)
                    {
                        b = (b & ~1) | ((textBytes[byteIndex] >> bitIndex) & 1);
                        bitIndex++;
                        if (bitIndex == 8) { bitIndex = 0; byteIndex++; }
                    }

                    bmp2.SetPixel(x, y, System.Drawing.Color.FromArgb(pixel.A, r, g, b));
                }
            }

            StegoImage.Source = BitmapToImageSource(bmp2);
            MessageBox.Show("Текст сховано!");
        }

        private void BtnExtract_Click(object sender, RoutedEventArgs e)
        {
            System.Drawing.Bitmap? target = bmp2 ?? bmp1;
            if (target == null) return;

            List<byte> extractedBytes = new List<byte>();
            int currentByte = 0;
            int bitCount = 0;

            for (int y = 0; y < target.Height; y++)
                for (int x = 0; x < target.Width; x++)
                {
                    System.Drawing.Color px = target.GetPixel(x, y);
                    foreach (int ch in new[] { px.R, px.G, px.B })
                    {
                        currentByte = currentByte | ((ch & 1) << bitCount);
                        bitCount++;
                        if (bitCount == 8)
                        {
                            extractedBytes.Add((byte)currentByte);
                            currentByte = 0;
                            bitCount = 0;
                        }
                    }

                    if (extractedBytes.Count >= 3)
                    {
                        byte b0 = extractedBytes[extractedBytes.Count - 1];
                        if (b0 < 0x20 && b0 != 0x0A && b0 != 0x0D)
                            goto Done;
                    }
                }

            Done:
            try
            {
                byte[] bytes = extractedBytes.ToArray();

                int endPos = bytes.Length;
                for (int i = 0; i < bytes.Length; i++)
                {
                    if (bytes[i] < 0x20 && bytes[i] != 0x0A && bytes[i] != 0x0D)
                    {
                        endPos = i;
                        break;
                    }
                }

                if (endPos > 0)
                {
                    string result = Encoding.UTF8.GetString(bytes, 0, endPos);

                    int dollarPos = result.IndexOf("$I");
                    if (dollarPos > 0)
                        result = result.Substring(0, dollarPos);
                    else if (result.EndsWith("$"))
                        result = result.Substring(0, result.Length - 1);

                    result = result.Trim();

                    // Перевіряємо що мінімум 80% символів є нормальними друкованими
                    int printable = result.Count(c => c >= 0x20 && c <= 0x7E || c > 0x7F);
                    double ratio = result.Length > 0 ? (double)printable / result.Length : 0;

                    if (result.Length < 5 || ratio < 0.8)
                    {
                        MessageBox.Show("Прихованого тексту не знайдено");
                        return;
                    }

                    MessageTextBox.Text = result;
                    MessageBox.Show("Готово");
                }
                else
                {
                    MessageBox.Show("Прихованого тексту не знайдено");
                }
            }
            catch
            {
                MessageBox.Show("Помилка декодування");
            }
        }

        private void BtnSave_Click(object sender, RoutedEventArgs e)
        {
            if (bmp2 == null)
            {
                MessageBox.Show("Немає зображення для збереження");
                return;
            }

            SaveFileDialog sfd = new SaveFileDialog();
            sfd.Filter = "PNG Image|*.png";

            if (sfd.ShowDialog() == true)
            {
                bmp2.Save(sfd.FileName, System.Drawing.Imaging.ImageFormat.Png);
                MessageBox.Show("Збережено");
            }
        }

        private BitmapImage BitmapToImageSource(System.Drawing.Bitmap bitmap)
        {
            MemoryStream memory = new MemoryStream();
            bitmap.Save(memory, System.Drawing.Imaging.ImageFormat.Png);
            memory.Position = 0;
            BitmapImage bitmapImage = new BitmapImage();
            bitmapImage.BeginInit();
            bitmapImage.StreamSource = memory;
            bitmapImage.CacheOption = BitmapCacheOption.OnLoad;
            bitmapImage.EndInit();
            return bitmapImage;
        }
    }
}