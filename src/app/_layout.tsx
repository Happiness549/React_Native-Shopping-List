import { Stack } from "expo-router";
import store from '../store'
import { Provider } from "react-redux";

export default function RootLayout() {
  <Provider store={store}>
  return <Stack />;
  </Provider>
}
