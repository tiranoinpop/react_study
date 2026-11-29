import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import 'bootstrap/dist/css/bootstrap.css'      // 예제 34~ : Bootstrap 스타일 (페이지 전체에 적용됨)
import './App.css'
import ImportConponet from './R003_ImportConponent'
//import LifecycleEx from './R004_LifeCycleEx'
//import LifecycleEx from './R005_LifeCycleEx'
//import LifecycleEx from './R006_LifeCycleEx'
//import LifecycleEx from './R007_LifeCycleEx'
import LifecycleEx from './R008_LifeCycleEx'
import Es6 from './R009_Es6'
import Variable from './R010_Variable'
import ClassPrototype from './R012_Class&Prototype'
import ArrowFunc from './R013_ArrowFunction'
import ForEach from './R014_ForEach'
import Map from './R015_Map'
import Jquery from './R016_Jquery'
import Greeting from './R017_Props'
import PropsDatatype from './R018_PropsDatatype'
import PropsBoolean from './R019_PropsBoolean'
import PropsObjVal from './R020_PropsObjVal'
import PropsRequired from './R021_PropsRequired'
import PropsDefault from './R022_PropsDefault'
import PropsNode from './R023_PropsNode'
import ReactState from './R024_ReactState'
import SetState from './R025_SetState'
import ForceUpdate from './R026_ForceUpdate'
import ReactComponent from './R027_ReactComponent'
import ReactPureComponent from './R028_ReactPureComponent'
import ShallowEqual from './R029_ShallowEqual'
import FunctionComponent from './R030_FunctionComponent'
import ReactHook from './R031_ReactHook'
import Fragments from './R032_Fragments'
import ReturnMap from './R033_ReturnMap'
import ReactstrapAlerts from './R034_ReactstrapAlerts'
import ReactstrapBadge from './R035_ReactstrapBadge'
import ReactstrapBreadcrumbs from './R036_ReactstrapBreadcrumbs'
import ReactstrapButtonDropdown from './R037_ReactstrapButtonDropdown'
import ReactstrapButtonGroup from './R038_ReactstrapButtonGroup'
import ReactstrapButtons from './R039_ReactstrapButtons'
import ReactstrapCard from './R040_ReactstrapCard'

function App() {
  return (
    <div>
      <h1>Hello React 200제</h1>
      <p>CSS 적용하기</p>
      <ImportConponet></ImportConponet>
      <LifecycleEx
        prop_value = 'FromApp.jsx'
        />
      <Es6 />
      <Variable />
      <ClassPrototype/>
      <ArrowFunc />
      <ForEach />
      <Map />
      <Jquery />
      <Greeting message="THIS IS PROPS" />
      <PropsDatatype
        String="react"
        Number={200}
        Boolean={1==1}
        Array={[0,1,8]}
        ObjectJson = {{react : "리액트", twohundred : "200"}}
        Function = {() => console.log("FunctionProps : function")}
        />
      <PropsBoolean BooleanTrueFalse={false} />
      <PropsBoolean BooleanTrueFalse />
      <PropsObjVal ObjectJson={{react : "리액트", twohundred : 200}} />
      <PropsRequired ReactString="리액트" />
      <PropsRequired />
      <PropsDefault ReactNumber={200} />
      <PropsDefault />
      <PropsNode>
        <span>node from App.js</span>
      </PropsNode>
      <ReactState reactString={"react"} />
      <SetState />
      <ForceUpdate />
      <ReactComponent />
      <ReactPureComponent />
      <ShallowEqual />
      <FunctionComponent contents="[THIS IS FunctionComponent]" />
      <ReactHook />
      <Fragments />
      <ReturnMap />
      <ReactstrapAlerts />
      <ReactstrapBadge />
      <ReactstrapBreadcrumbs />
      <ReactstrapButtonDropdown />
      <ReactstrapButtonGroup />
      <ReactstrapButtons />
      <ReactstrapCard />
    </div>
  )
}

export default App