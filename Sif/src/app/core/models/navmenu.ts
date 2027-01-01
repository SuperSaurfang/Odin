export type NavMenu = {
  navmenuId?: number;
  parentId?: number;
  link?: string;
  navmenuOrder?: number;
  displayText?: string;
  isDropdown?: boolean;
  isLabel?: boolean;
  children?: NavMenu[]
}
