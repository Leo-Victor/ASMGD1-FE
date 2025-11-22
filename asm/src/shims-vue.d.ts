// File: src/shims-vue.d.ts

declare module '*.vue' {
  import { DefineComponent } from 'vue'
  // Định nghĩa kiểu cho Vue component (tùy chọn)
  // eslint-disable-next-line @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>
  export default component
}