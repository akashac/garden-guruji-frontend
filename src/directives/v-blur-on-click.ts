// directives/v-blur-on-click.ts
export default {
  beforeMount(el: HTMLElement) {
    el.addEventListener('click', () => el.blur());
  },
  unmounted(el: HTMLElement) {
    el.removeEventListener('click', () => el.blur());
  }
}
