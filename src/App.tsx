import { SetStateAction, useState } from "react";
import "./App.css";
import { ChatCont } from "./chatCont/chatCont";
import { Input } from "./input/input";
import { Sidebar } from "./sidebar/sidebar";
import { Title } from "./title/title";

function App() {
  const [childData, setChildData] = useState("");
  const [toggleBar, setTogglebar] = useState(false);
  // window.onresize

  // console.log(window.innerWidth);

  const handleCtrl = (value: SetStateAction<boolean>) => {
    setTogglebar(value);
    console.log(value);
  };
  function handleDataFromChild(value: SetStateAction<string>) {
    setChildData(value);
  }

  return (
    <div className="cont">
      <Sidebar controlToggle={handleCtrl} toggleCtrl={toggleBar} />
      <div className="main">
        <Title controlToggle={handleCtrl} toggle={toggleBar} />
        <ChatCont message={childData} />
        <Input sendData={handleDataFromChild} />
      </div>
    </div>
  );
}

export default App;
