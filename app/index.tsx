import { View } from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View className={'flex-1 items-center justify-center'}>
      <Link href="/home" asChild>
        <Button className="transition-all duration-200 active:scale-75 active:bg-black data-[active=true]:bg-black">
          <ButtonText>Button</ButtonText>
        </Button>
      </Link>
    </View>
  );
}
