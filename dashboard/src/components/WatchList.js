import React, { useState } from "react";
import { Tooltip, Grow } from "@mui/material";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import MoreHoriz from "@mui/icons-material/MoreHoriz";
import { watchlist } from "../data/data";

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts">{watchlist.length}/ 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchlistItem stock={stock} key={index} />;
        })}
      </ul>
    </div>
  );
};

const WatchlistItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handelMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };
  const handelMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li
      className="watchlist-item"
      onMouseEnter={handelMouseEnter}
      onMouseLeave={handelMouseLeave}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percentage">{stock.percentage}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="percentage">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && < WatchListActions uid={stock.name}/>}
    </li>
  );
};
  const WatchListActions=({uid}) =>{

    return (
        <span>
          <Tooltip 
           title="Buy (B)"
           placement="top"
           arrow
           TransitionComponent={Grow}
          >
             <button className="buy">Buy</button>

          </Tooltip>
           <Tooltip 
           title="Sell (S)"
           placement="top"
           arrow
           TransitionComponent={Grow}
          >
             <button className="sell">Sell</button>

          </Tooltip>
           <Tooltip 
           title="Analytics (A)"
           placement="top"
           arrow
           TransitionComponent={Grow}
          >
            <button>
             <BarChartOutlined className="icon"/></button>
          </Tooltip>
          <Tooltip 
           title="more (M)"
           placement="top"
           arrow
           TransitionComponent={Grow}
          >
            <button>
             <MoreHoriz className="icon"/></button>

          </Tooltip>

        </span>

    );
  }




export default WatchList;