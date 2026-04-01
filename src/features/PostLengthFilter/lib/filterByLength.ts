
export const filterByLength = <T extends { title: string }>({
  entitys,
  sortDesc,
}: {
  entitys: T[];
  sortDesc: boolean;
}): T[] => {
  return [...entitys].sort((a, b) =>
    sortDesc ? b.title.length - a.title.length : a.title.length - b.title.length
  );
};
