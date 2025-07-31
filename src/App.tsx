import React from "react";
import { STATUS } from "./entities/status";
import Loader from "./components/Loader/Loader";
import TreeView from "./components/TreeView/TreeView";
import Input from "./components/Input/Input";
import useSearchData from "./hooks/useSearchData/useSearchData";

const App: React.FC = () => {
  const { searchValue, filteredData, status, handleChange } = useSearchData();

  return (
    <div className="m-6">
      <header>
        <h1 className="text-3xl font-bold underline">
          Campaign Evaluation Tree
        </h1>
      </header>
      <main className="flex gap-6 flex-col">
        <Input
          value={searchValue}
          onChange={handleChange}
          placeholder="Search by name..."
        />
        {status === STATUS.LOADING && <Loader />}
        {filteredData ? (
          <>
            <h4 className="text-xl font-bold underline">
              Campaign Evaluation Tree Assignment
            </h4>

            <TreeView node={filteredData} level={0} />
          </>
        ) : (
          <p>No results found</p>
        )}
      </main>
    </div>
  );
};

export default App;
