export const HorizontalList = ({ children, style, ...restProps }) => {
  return (
    <div
      style={style}
      className="flex w-full whitespace-nowrap overflow-x-hidden hideScroll"
      {...restProps}
    >
      {children}
    </div>
  );
};
