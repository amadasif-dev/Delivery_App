import AppColors from '../theme/AppColors';

export const lightTheme = {
  mode: 'light',
  backgroundColor: '#FFFFFF',
  textColor: AppColors.secondary,
  statusBarStyle: 'dark-content',
};

export const darkTheme = {
  mode: 'dark',
  backgroundColor: AppColors.black,
  textColor: AppColors.white,
  statusBarStyle: 'light-content',
  cardBoxColor: AppColors.secondary,
};
