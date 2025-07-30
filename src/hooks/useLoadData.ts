import { useEffect, useState } from "react";
import { TreeNode } from "../entities/tree";
import { STATUS } from "../entities/status";
import api from "../api/getData";
import { attachTreeNodesToIds } from "../utils/treeNodes";

const useLoadData = () => {
  const [treeData, setTreeData] = useState<TreeNode | null>(null);
  const [status, setStatus] = useState<STATUS>(STATUS.LOADING);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.getApiData();
        const data = response;
        const treeNodes = attachTreeNodesToIds(data.set);
        setTreeData(treeNodes);
      } catch (error) {
        setStatus(STATUS.ERROR);
      } finally {
        setStatus(STATUS.SUCCESS);
      }
    };

    fetchData();
  }, []);

  return {
    treeData,
    status,
    setStatus,
  };
};

export default useLoadData;
