// Keep Home Assistant's native weather card; change only its heading styles.
const helpers = await window.loadCardHelpers();
helpers.createCardElement({type: "weather-forecast", entity: "weather.location_heading_loader"});
await customElements.whenDefined("hui-weather-forecast-card");
const NativeWeather = customElements.get("hui-weather-forecast-card");
const headingStyles = new CSSStyleSheet();
headingStyles.replaceSync(`
  .name-state { display: flex; flex-direction: column; }
  .name-state .name {
    order: -1;
    font-size: var(--ha-font-size-3xl, 24px);
    color: var(--primary-text-color);
  }
  .name-state .state {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }
`);
class LocationFirstWeatherCard extends NativeWeather {
  static get styles() { return [super.styles, headingStyles]; }
}
if (!customElements.get("location-first-weather-card")) {
  customElements.define("location-first-weather-card", LocationFirstWeatherCard);
}
