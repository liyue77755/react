// npx create-react-app react-basic  创建react项目
// npx Node.js工具命令
// create-react-app(简称cra) 核心包 用于创建react项目  是一个快速创建react开发环境的工具 底层由Webpack构建 封装了配置细节
// react-basic 项目名称

// JSX本质
// 它不是标准的JS语法 他是js的语法扩展 浏览器本身不能识别 需要通过解析工具做解析才能在浏览器中运行

// 这个文件是项目的入口 从这里开始运行

// React必要的两个核心包
import React from 'react';
import ReactDOM from 'react-dom/client';

// 导入项目的根组件
import App from './App';

// 把App根组件渲染到id为root的dom节点上
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render( <App />);

