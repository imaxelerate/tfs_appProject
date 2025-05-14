import { StyleSheet, View, Text } from 'react-native';
import { AppTitle } from '~/components/AppTitle'
;
import { BgSvg } from '~/components/BgSvg';
import { LoginForm} from '~/components/login/LoginForm'

export default function Login() {

  return (
    <View style={styles.container}>
      <BgSvg></BgSvg>
      <AppTitle />
      <LoginForm />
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
