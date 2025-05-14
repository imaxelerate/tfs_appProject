import { StyleSheet, View, Text } from 'react-native';

import {RegisterForm} from '~/components/register/RegisterForm'
import { AppTitle } from '~/components/AppTitle';

import { BgSvg } from '~/components/BgSvg';

export default function Register() {

  return (
    <View style={styles.container}>
      <BgSvg></BgSvg>
      <AppTitle />
      <RegisterForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
});
