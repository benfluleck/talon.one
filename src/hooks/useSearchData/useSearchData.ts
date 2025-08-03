import { useEffect, useState } from "react";
import debounce from "lodash.debounce";
import { TreeNode } from "../../entities/tree";
import { filterTreeByName } from "../../utils/treeNodes";
import useLoadData from "../useLoadData/useLoadData";

const useSearchData = () => {
  const { status, treeData, setStatus } = useLoadData();
  const [searchValue, setSearchValue] = useState<string>("");
  const [filteredData, setFilteredData] = useState<TreeNode | null>(null);

  useEffect(() => {
    if (searchValue === "") {
      setFilteredData(treeData);
      return;
    }
    try {
      if (!treeData) {
        setFilteredData(null);
        return;
      }

      debouncedSearch(treeData, searchValue);
    } catch (error) {
      console.log(error);
    }
  }, [searchValue, treeData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    if (e.target.value === "") {
      setSearchValue("");
    }
  };

  const debouncedSearch = debounce((treeData, searchValue) => {
    const result = filterTreeByName(treeData, searchValue);
    setFilteredData(result);
  }, 800);

  return {
    searchValue,
    filteredData,
    setStatus,
    setSearchValue,
    handleChange,
    status,
  };
};

export default useSearchData;
