import { Stack } from "expo-router";

const StackLayout = () => {
  return <Stack  screenOptions={{headerShown: false}}/>;
}

const RootLayout = () => {
  return (
      <StackLayout />
  )
}

export default RootLayout; 
