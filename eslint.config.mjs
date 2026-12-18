import eslintNextVitals from "eslint-config-next/core-web-vitals";
import eslintNextTs from "eslint-config-next/typescript";

const eslintConfig = [...eslintNextVitals, ...eslintNextTs];

export default eslintConfig;
