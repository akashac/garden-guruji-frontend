// directives/v-blur-on-click.ts
export default {
  mounted(el: HTMLElement) {
    el.addEventListener('click', () => el.blur())
  }
}
