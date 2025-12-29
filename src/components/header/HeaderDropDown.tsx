import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Link from "next/link";

interface SubMenuItem {
  id?: number;
  label: string;
  link: string;
}

const HeaderDropDown = ({
  anchorEl,
  open,
  subLinks,
  onClose,
}: {
  anchorEl: HTMLElement | null;
  open: boolean;
  subLinks: SubMenuItem[];
  onClose: () => void;
}) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      MenuListProps={{
        onMouseEnter: () => {},
        onMouseLeave: onClose,
      }}
      disableAutoFocusItem
    >
      {subLinks.map((item) => (
        <MenuItem key={item.id} onClick={onClose}>
          <Link href={item.link} style={{ textDecoration: "none", color: "inherit" }}>
            {item.label}
          </Link>
        </MenuItem>
      ))}
    </Menu>
  );
};

export default HeaderDropDown;
