import type { ReactNode, PropsWithChildren } from "react";

export interface ItemListProps<T> extends PropsWithChildren<{}> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor?: (item: T, index: number) => string | number;
}

const ItemList = <T,>({
  items,
  renderItem,
  keyExtractor,
  children,
}: ItemListProps<T>) => {
  return (
    <>
      {children}
      {items.map((item, index) => (
        <div key={keyExtractor ? keyExtractor(item, index) : index}>
          {renderItem(item, index)}
        </div>
      ))}
    </>
  );
};

export default ItemList;
