# react_study

"초보자를 위한 리액트 200제" 를 따라 하며 만드는 React 실습 프로젝트입니다.
책은 create-react-app 기준이지만, 이 프로젝트는 **Vite + React 19** 로 진행합니다.

- 공부 노트 : https://tiranoinpop.github.io/my_front_end_study/react_study.html

## 실행

```bash
npm install     # 처음 한 번 (node_modules 생성)
npm run dev     # 개발 서버 → http://localhost:5173
```

## 구성

| 파일 | 내용 |
|---|---|
| `src/App.jsx` | 예제를 불러와 화면에 보여 주는 첫 컴포넌트 |
| `src/R003_ImportConponent.jsx` | 예제 3 : 컴포넌트 import / export |
| `src/R004 ~ R008_LifeCycleEx.jsx` | 예제 4~8 : 생명주기 함수 (render, constructor, getDerivedStateFromProps, componentDidMount, setState, shouldComponentUpdate) |
| `src/R009 ~ R015_*.jsx` | 예제 9~15 : ES6 문법 (템플릿 리터럴, var·let·const, 전개 연산자, class, 화살표 함수와 this, forEach, map) |
| `src/R016_Jquery.jsx` | 예제 16 : React 에서 jQuery 사용 (`npm install jquery`) |
| `src/R017_Props.jsx` | 예제 17 : props 기본 (`this.props.message`) |
| `src/R018_PropsDatatype.jsx` | 예제 18 : props 자료형과 propTypes (`npm install prop-types`) |
| `src/R019 ~ R022_*.jsx` | 예제 19~22 : 불린 props, 객체 props(shape), 필수 props(isRequired), 기본값(defaultProps) |
| `src/R023_PropsNode.jsx` | 예제 23 : props.children (태그 사이의 노드 전달) |
| `src/R024 ~ R028_*.jsx` | 예제 24~28 : state, setState, forceUpdate, Component vs PureComponent |
| `src/R029_ShallowEqual.jsx` | 예제 29 : 얕은 비교 함수 (`npm install shallow-equal`) |
| `src/R030 ~ R033_*.jsx` | 예제 30~33 : 함수형 컴포넌트, Hook(useState, useEffect), Fragment, map() 과 key |
| `src/R034 ~ R040_Reactstrap*.jsx` | 예제 34~40 : reactstrap (Alert, Badge, Breadcrumb, ButtonDropdown, ButtonGroup, Button, Card) (`npm install reactstrap bootstrap`) |

## 책(CRA) ↔ 이 프로젝트(Vite)

| 책 | 이 프로젝트 |
|---|---|
| `src/App.js` | `src/App.jsx` |
| `src/index.js` | `src/main.jsx` |
| `npm start` | `npm run dev` |
| `localhost:3000` | `localhost:5173` |
