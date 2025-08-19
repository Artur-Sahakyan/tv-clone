import { useContext, useEffect } from "react";
import { FocusContext } from "../../contexts";
import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { TEXT_TYPES } from "../../constants/textTypes";
import { PATHS } from "../../constants/paths";
import { focusEl, getElement } from "../../utils/navigation/shared";
import { useLocation, useNavigate } from "react-router-dom";
import { horizontalScale, verticalScale } from "../../utils";
import { Text } from "../Text";
import {
  SearchIcon,
  HomeIcon,
  ChannelsIcon,
  LiveSportIcon,
  MoviesIcon,
  SeriesIcon,
  KidsIcon,
} from "../Icon";
import Avatar from "./Avatar";
import Settings from "./Settings";
import classNames from "classnames";
import { CATEGORIES_DATA } from "../../MOCK/categories";

const getItems = ({ categories = [] }) => {
  const getLogo = (slug) => {
    switch (`/${slug}`) {
      case PATHS.HOME || "/home":
        return HomeIcon;
      case PATHS.CHANNELS:
        return ChannelsIcon;
      case PATHS.LIVE_SPORTS:
        return LiveSportIcon;
      case PATHS.MOVIES:
        return MoviesIcon;
      case PATHS.SERIES:
        return SeriesIcon;
      case PATHS.KIDS:
        return KidsIcon;

      default:
        return null;
    }
  };

  const formattedCategories = categories?.map((category, index) => {
    return {
      Logo: getLogo(category.slug),
      title: category.name,
      path: `/${category.slug}`,
      navigateId: `nav-${index + 1}`,
    };
  });

  return [
    {
      Logo: SearchIcon,
      title: "Search",
      path: PATHS.SEARCH,
      navigateId: "nav-0",
    },
    ...(formattedCategories || []),
  ];
};

const Header = () => {
  const { pathname } = useLocation();
  const { dispatch: dispatchFocus, prefix, id } = useContext(FocusContext);
  const isVideoPage = pathname === PATHS.VIDEO;
  const isNavbarFocused = prefix === PREFIXES.NAV;
  const navigator = useNavigate();
  const ITEMS = CATEGORIES_DATA
    ? getItems({ categories: CATEGORIES_DATA })
    : [];

  useEffect(() => {
    const el = getElement(FIRST_IDS.SECTION);
    focusEl({
      el,
      prefix: PREFIXES.SECTION,
      id: FIRST_IDS.SECTION,
      dispatchFocus,
    });
  }, [dispatchFocus]);

  useEffect(() => {
    if (isNavbarFocused) {
      let el = null;
      let id = null;
      if (pathname === PATHS.SETTINGS) {
        el = document.getElementById(`nav-${ITEMS.length}`);
        id = `nav-${ITEMS.length}`;
      } else {
        const activeId = ITEMS.find((el) => el.path === pathname)?.navigateId;
        el = document.getElementById(activeId);
        id = activeId;
      }
      if (el && id) {
        focusEl({
          el,
          prefix: PREFIXES.NAV,
          id: id,
          dispatchFocus,
        });
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNavbarFocused]);

  const changePage = (path) => {
    navigator(path);
  };

  if (isVideoPage) {
    return null;
  }

  return (
    <div
      style={isNavbarFocused ? STYLES.bigBox : STYLES.smallBox}
      className={classNames(
        "flex flex-col fixed z-50 justify-between",
        isNavbarFocused ? "gradientBackground" : "bg-[#0000004D]"
      )}
    >
      <Avatar isNavbarFocused={isNavbarFocused} />

      <div className="flex flex-col justify-center">
        {ITEMS.map((item, index) => {
          const { Logo, title, path, navigateId } = item;
          const isActivePage = pathname === path;

          return (
            <button
              key={navigateId}
              id={navigateId}
              className="group rounded-full outline-none bg-transparent focus:bg-white"
              onClick={() => changePage(path)}
            >
              <div
                style={isNavbarFocused ? STYLES.bigItem : STYLES.smallItem}
                className={classNames("flex items-center", {
                  "justify-center": !isNavbarFocused,
                })}
              >
                <div
                  style={STYLES.borderBottom}
                  className={classNames({
                    "rounded-sm  border-main": isActivePage,
                    "border-transparent": !isActivePage,
                  })}
                >
                  {Logo ? (
                    <Logo
                      color={id === `nav-${index}` ? "#131314" : undefined}
                    />
                  ) : null}
                  <div style={STYLES.space} />
                </div>

                {isNavbarFocused ? (
                  <Text
                    type={TEXT_TYPES.TITLE_MEDIUM}
                    style={{ ...STYLES.space, ...STYLES.title }}
                    className="text-[#C4C7C5] group-focus:text-[#131314]"
                  >
                    {title}
                  </Text>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {isNavbarFocused ? <Settings /> : <div className="group" />}
    </div>
  );
};

export default Header;

const STYLES = {
  bigBox: {
    height: window.innerHeight,
    paddingLeft: horizontalScale(12),
    paddingRight: horizontalScale(12),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(18),
  },
  smallBox: {
    height: window.innerHeight,
    paddingLeft: horizontalScale(2),
    paddingRight: horizontalScale(2),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(18),
    minWidth: horizontalScale(58),
    maxWidth: horizontalScale(58),
  },
  bigItem: {
    marginLeft: horizontalScale(16),
    marginRight: horizontalScale(16),
    marginTop: verticalScale(7),
    marginBottom: verticalScale(7),
    minHeight: verticalScale(32),
    maxHeight: verticalScale(32),
  },
  smallItem: {
    marginLeft: horizontalScale(2),
    marginRight: horizontalScale(2),
    marginTop: verticalScale(7),
    marginBottom: verticalScale(7),
    minHeight: verticalScale(32),
    maxHeight: verticalScale(32),
  },
  title: {
    marginLeft: horizontalScale(12),
    marginRight: horizontalScale(40),
  },
  icon: {
    width: horizontalScale(24),
    height: horizontalScale(24),
  },
  space: {
    marginBottom: verticalScale(2),
  },
  borderBottom: {
    borderBottomWidth: horizontalScale(2),
  },
};
