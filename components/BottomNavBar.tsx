import { forwardRef } from 'react';
import { View, Text, TouchableWithoutFeedback, StyleSheet, TouchableOpacityProps, TouchableOpacity } from 'react-native';
import { Link, RelativePathString, usePathname } from 'expo-router';
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';

type ButtonProps = {
  title: string;
  icon: React.ReactNode;
  iconFilled: React.ReactNode;
  href: string;
} & TouchableOpacityProps;

const NavButton = forwardRef<View, ButtonProps>(({ title, icon, href, iconFilled, ...props }, ref) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href as RelativePathString} asChild>
      <TouchableOpacity ref={ref} {...props}>
        <View style={[styles.button, props.style]}>
          {isActive? iconFilled : icon}
        </View>
      </TouchableOpacity>
    </Link>
  )
});


export const BottomNavBar = () => {
  return (
    <View style={styles.container}>
      <NavButton
        title="Community"
        icon={<FontAwesome6 name="people-group" color="#f3f3f3" size={24} />}
        iconFilled={<FontAwesome6 name="people-group" color="#098FB5" fill="#098FB5" size={24} />}
        href='/community'
      />
      <NavButton
        title="My Trip"
        icon={<FontAwesome6 name="route" color="#f3f3f3" size={24} />}
        iconFilled={<FontAwesome6 name="route" color="#098FB5" fill="#098FB5" size={24} />}
        href='/my-trip'
      />
      <NavButton
        title="Map"
        icon={<FontAwesome name="map" color="#f3f3f3" size={24} />}
        iconFilled={<FontAwesome name="map" color="#098FB5" fill="#098FB5" size={24} />}
        href='/map'
      />
      <NavButton
        title="Warnings"
        icon={<FontAwesome name="warning"  color="#f3f3f3" size={24} />}
        iconFilled={<FontAwesome name="warning" color="#098FB5" fill="#098FB5" size={24} />}
        href='/warnings'
      />
      <NavButton
        title="Profile"
        icon={<FontAwesome name="user" color="#f3f3f3" size={24} />}
        iconFilled={<FontAwesome name="user" color="#098FB5" fill="#098FB5" size={24} />}
        href='/profile'
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    paddingBottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#313131',
    paddingVertical: 12,
    paddingHorizontal: 8,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    zIndex: 50,
  },
  button: {
    alignItems: 'center',
    flex: 1,
    zIndex: 55,
  }
});
