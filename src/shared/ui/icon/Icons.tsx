import type { FC, SVGProps } from 'react';
import clsx from 'clsx';
import styles from './Icon.module.css';
import type { IconsName } from './IconsName.ts';

// Автоматический импорт всех SVG иконок
const importAll = (
  r: WebpackContext
): Record<string, FC<SVGProps<SVGSVGElement>>> => {
  const icons: Record<string, FC<SVGProps<SVGSVGElement>>> = {};

  r.keys().forEach((key: string) => {
    const iconName = key
      .replace('./', '')
      .replace('.svg', '')
      .replace('?react', '');

    const importedModule = r(key);
    // Используем ReactComponent или default
    if (importedModule.ReactComponent) {
      icons[iconName] = importedModule.ReactComponent;
    } else if (importedModule.default) {
      icons[iconName] = importedModule.default;
    }
  });

  return icons;
};

// Импортируем все иконки из папки assets/icons
const iconContext: WebpackContext = require.context(
  '../../../assets/icons',
  false,
  /\.svg$/
);

const importedIcons = importAll(iconContext);

// Создаем маппинг имен иконок
const icons: Record<IconsName, FC<SVGProps<SVGSVGElement>>> = {
  done: importedIcons['Done'],
  notification: importedIcons['notification'],
  userCircle: importedIcons['user-circle']
};

interface IconProps {
  name: IconsName;
  size?: 's' | 'm' | 'l' | number;
  className?: string;
  color?: string;
  strokeWidth?: number | string;
  alt?: string;
  onClick?: () => void;
}

export const Icon: FC<IconProps> = ({
  name,
  size = 's',
  className,
  color,
  alt,
  strokeWidth,
  onClick
}) => {
  const IconComponent = icons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  const sizeMap = {
    s: 24,
    m: 54,
    l: 75
  };

  const iconSize = typeof size === 'number' ? size : sizeMap[size];

  return (
    <IconComponent
      className={clsx(styles.icon, className)}
      style={{
        width: iconSize,
        height: iconSize,
        fill: color,
        strokeWidth: strokeWidth
      }}
      role='img'
      aria-label={alt}
      onClick={onClick}
    />
  );
};

// пример использования
//
// import { Icon } from '../shared/ui/icon';
//
// // Просто отображаем иконку
// export const SearchComponent = () => {
//   return (
//     <div>
//       <Icon name="search" size="s" />
//       <Icon name="user" />
//       <Icon name="notification" />
//     </div>
//   );
// };
