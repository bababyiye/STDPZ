import * as yup from 'yup';

export const settingsSchema = yup.object().shape({
    pairsCount: yup
        .number()
        .min(4, 'Мінімум 4 пари')
        .max(10, 'Максимум 10 пар')
        .required(),
});