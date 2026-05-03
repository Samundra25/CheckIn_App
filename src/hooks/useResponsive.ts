import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= 768;
  const isPhone = width < 768;

  return {
    width,
    height,
    isTablet,
    isPhone,
    // font scaling
    fs: (tabletSize: number, phoneSize: number) =>
      isTablet ? tabletSize : phoneSize,
    // spacing scaling
    sp: (tabletSize: number, phoneSize: number) =>
      isTablet ? tabletSize : phoneSize,
  };
}