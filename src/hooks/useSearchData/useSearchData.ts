import { useEffect, useState } from "react";
import debounce from "lodash.debounce";
import { TreeNode } from "../../entities/tree";
import { STATUS } from "../../entities/status";
import { filterTreeByName } from "../../utils/treeNodes";
import useLoadData from "../useLoadData/useLoadData";

const useSearchData = () => {
  const { status, treeData, setStatus } = useLoadData();
  const [searchValue, setSearchValue] = useState<string>("");
  const [filteredData, setFilteredData] = useState<TreeNode | null>(null);

  useEffect(() => {
    const findNodes = async () => {
      try {
        setStatus(STATUS.SEARCHING);
        if (!treeData) {
          setFilteredData(null);
          return;
        }
        const result = filterTreeByName(treeData, searchValue);
        setFilteredData(result);
      } catch (error) {
        setStatus(STATUS.ERROR);
        console.log(error);
      }
    };

    if (searchValue === "") {
      setFilteredData(treeData);
      return;
    }

    findNodes();
  }, [searchValue, treeData, setStatus]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
    if (e.target.value === "") {
      setSearchValue("");
      setStatus(STATUS.SUCCESS);
    }
  };

  const debouncedSearch = debounce((searchTerm) => {
    setSearchValue(searchTerm);
  }, 300);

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
