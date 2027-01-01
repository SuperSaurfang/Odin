import { NavMenu } from '@app/core/models';

export type MenuType = 'page' | 'category' | 'label';

export function createNavMenuLink(type: MenuType, menu: NavMenu): NavMenu {
  switch (type) {
    case 'page':
      return pageMenu(menu);
    case 'category':
      return categoryMenu(menu);
    case 'label':
      return menu;
  }
}

function pageMenu(menu: NavMenu): NavMenu {
  return {
    link: `/page/${menu.displayText}`,
    displayText: menu.displayText,
    navmenuOrder: menu.navmenuOrder,
    children: []
  };
}

function categoryMenu(menu: NavMenu): NavMenu {
  return {
    link: `/category/${menu.displayText}`,
    displayText: menu.displayText,
    navmenuOrder: menu.navmenuOrder,
    children: []
  };
}


