import TweetCard from "@/components/twit";
import generateFakeTweets from "@/utils/twit";
import { AnimatedLegendList } from "@legendapp/list/reanimated";
import {
    createMaterialTopTabNavigator,
    MaterialTopTabBar,
    MaterialTopTabBarProps,
} from "@react-navigation/material-top-tabs";
import { Image, View } from "react-native";
import HeaderMotion, {
    createHeaderMotionScrollable,
    useActiveScrollId,
    useMotionProgress,
} from "react-native-header-motion";
import {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const TopTab = createMaterialTopTabNavigator();

const HeaderMotionLegendList = createHeaderMotionScrollable(
  AnimatedLegendList,
  {
    displayName: "HeaderMotionLegendList",
    isComponentAnimated: true,
  },
);

const ONE_TWITS = generateFakeTweets(100);
const SECOND = generateFakeTweets(50);

const COLOR_YOU_WANT_IN_SAFE_AREA = "#FFF";

function CollapsibleHeader({
  topBarProps,
}: {
  topBarProps: MaterialTopTabBarProps;
}) {
  const { progress, progressThreshold } = useMotionProgress();

  const containerStyle = useAnimatedStyle(() => {
    const threshold = progressThreshold.get();

    return {
      transform: [
        {
          translateY: interpolate(
            progress.get(),
            [0, 1],
            [0, -threshold],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const infoStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [0, 0.5], [1, 0], Extrapolation.CLAMP),
  }));

  return (
    /* Maybe add an sticky at position in order to stop on x top, like the safe, so Non dynamic should placed there insets.top */
    <HeaderMotion.Header style={[containerStyle, { zIndex: 1 }]}>
      <View style={{ backgroundColor: COLOR_YOU_WANT_IN_SAFE_AREA }}>
        {/* Cover photo */}
        <HeaderMotion.Header.Dynamic style={infoStyle}>
          <Image
            style={{
              aspectRatio: 16 / 9,
              width: "100%",
              backgroundColor: "tomato",
            }}
          />
        </HeaderMotion.Header.Dynamic>
      </View>

      <MaterialTopTabBar {...topBarProps} />
    </HeaderMotion.Header>
  );
}

const ScreenOne = () => {
  return (
    <HeaderMotionLegendList
      scrollId="one"
      data={ONE_TWITS}
      renderItem={({ item }) => <TweetCard tweet={item} />}
      keyExtractor={(item) => item.id}
    />
  );
};

const ScreenTwo = () => {
  return (
    <HeaderMotionLegendList
      scrollId="two"
      data={SECOND}
      renderItem={({ item }) => <TweetCard tweet={item} />}
      keyExtractor={(item) => item.id}
    />
  );
};

export default function IndexPage() {
  const insets = useSafeAreaInsets();
  const [activeScrollId, setActiveScrollId] = useActiveScrollId<string>("one");

  return (
    <HeaderMotion
      activeScrollId={activeScrollId.sv}
      progressThreshold={(measured) => measured - insets.top}
    >
      <TopTab.Navigator
        screenListeners={({ route }) => ({
          focus: (e) => {
            setActiveScrollId(route.name);
          },
        })}
        tabBar={(props) => (
          <HeaderMotion.Bridge>
            {(ctx) => (
              <>
                <HeaderMotion.NavigationBridge value={ctx}>
                  <CollapsibleHeader topBarProps={props} />
                </HeaderMotion.NavigationBridge>
              </>
            )}
          </HeaderMotion.Bridge>
        )}
      >
        <TopTab.Screen name="one" component={ScreenOne} />
        <TopTab.Screen name="two" component={ScreenTwo} />
      </TopTab.Navigator>
    </HeaderMotion>
  );
}
