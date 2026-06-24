import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { THistory } from "@/src/types";
import {
  IMAGES,
  COLORS,
  relativeTimeObject,
  FONTS,
  PLOT_COLORS,
  APP_NAME,
} from "@/src/constants";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import updateLocal from "dayjs/plugin/updateLocale";
import Animated, { SlideInLeft, SlideInRight } from "react-native-reanimated";
import Card from "@/src/components/Card/Card";
import { BarChart, CurveType } from "react-native-gifted-charts";
import LegendItem from "@/src/components/LegendItem/LegendItem";
import Button from "@/src/components/Button/Button";
import { MaterialIcons } from "@expo/vector-icons";
import { onImpact } from "@/src/utils";
import { useSettingsStore } from "@/src/store/settingsStore";

dayjs.extend(relativeTime);
dayjs.extend(updateLocal);
dayjs.updateLocale("en", {
  relativeTime: relativeTimeObject,
});

const Page = () => {
  const { result } = useLocalSearchParams<{ result: string }>();
  const data = React.useMemo<THistory>(() => JSON.parse(result), [result]);
  const { settings } = useSettingsStore();
  const router = useRouter();

  const plotsData = React.useMemo(() => {
    const { condition_probabilities, fruit_probabilities } = data.prediction;
    const condition = condition_probabilities.map((condition) => {
      const probability = condition.probability * 100;
      return {
        value: probability,
        condition: `${condition.class_label} (${condition.label}) • ${probability.toFixed(0)}%`,
        frontColor: PLOT_COLORS[condition.label],
      };
    });
    const fruit = fruit_probabilities.map((fruit) => {
      const probability = fruit.probability * 100;
      return {
        value: probability,
        fruit: `${fruit.class_label} (${fruit.label}) • ${probability.toFixed(0)}%`,
        frontColor: PLOT_COLORS[fruit.label],
      };
    });

    return {
      condition,
      fruit,
    };
  }, [data]);

  return (
    <ImageBackground
      style={{
        flex: 1,
      }}
      source={IMAGES.background}
      blurRadius={80}
    >
      <ScrollView
        contentContainerStyle={{
          backgroundColor: COLORS.transparent,
          paddingBottom: 100,
          paddingHorizontal: 10,
          gap: 5,
        }}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={SlideInRight.duration(200).delay(200)}>
          <Card style={[styles.card, { marginTop: 30 }]}>
            <View
              style={{
                backgroundColor: COLORS.secondary,
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                padding: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.white,
                }}
              >
                {dayjs(new Date(data.date)).fromNow()} ago
              </Text>
            </View>
            <View style={[styles.badge, {}]}>
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.white,
                }}
              >
                Image
              </Text>
            </View>

            <Text
              style={{
                fontFamily: FONTS.bold,
                fontSize: 20,
              }}
            >
              Prediction Image
            </Text>
            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 14,
                color: COLORS.black,
              }}
            >
              The image that was used for the predictions response.
            </Text>

            <TouchableOpacity
              onPress={async () => {
                if (settings.haptics) {
                  await onImpact();
                }
                router.push({
                  pathname: "/(common)/image-viewer",
                  params: {
                    uri: data.uri,
                    title: "Prediction Image",
                  },
                });
              }}
            >
              <Animated.Image
                source={{
                  uri: data.uri,
                }}
                style={{
                  width: 200,
                  height: 200,
                  alignSelf: "center",
                  marginVertical: 20,
                }}
              />
            </TouchableOpacity>

            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 16,
                textAlign: "center",
                color: COLORS.red,
              }}
            >
              {data.size} • {data.time.toFixed(2)}s
            </Text>
          </Card>
        </Animated.View>

        <Animated.View entering={SlideInLeft.duration(200).delay(200)}>
          <Card style={[styles.card]}>
            <View
              style={{
                backgroundColor: COLORS.secondary,
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                padding: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.white,
                }}
              >
                {dayjs(new Date(data.date)).fromNow()} ago
              </Text>
            </View>
            <Text
              style={{
                fontFamily: FONTS.bold,
                fontSize: 20,
              }}
            >
              Product Prediction
            </Text>
            <Text
              style={{
                fontFamily: FONTS.regular,
                fontSize: 14,
                color: COLORS.black,
              }}
            >
              Based on the provided image, {APP_NAME} predict the product as "
              {data.prediction.fruit_prediction.class_label}".
            </Text>

            <View
              style={{
                paddingBottom: 30,
                marginTop: 20,
              }}
            >
              <BarChart
                barWidth={30}
                noOfSections={3}
                barBorderRadius={4}
                minHeight={5}
                frontColor={COLORS.gray}
                data={plotsData.fruit}
                yAxisThickness={0}
                xAxisThickness={0}
                width={300}
                isAnimated
                animationDuration={300}
                gradientColor={COLORS.red}
                xAxisLabelTextStyle={{
                  fontFamily: FONTS.bold,
                  color: COLORS.black,
                }}
                yAxisTextStyle={{
                  fontFamily: FONTS.bold,
                  color: COLORS.black,
                }}
                yAxisLabelSuffix="%"
                showLine
                rotateLabel
                roundToDigits={1}
                lineConfig={{
                  curved: true,
                  color: COLORS.secondary,
                  curveType: CurveType.QUADRATIC,
                  isAnimated: true,
                  dataPointsColor: COLORS.red,
                  animationDuration: 300,
                  thickness: 2,
                }}
              />
            </View>
            <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              {plotsData.fruit.map((data, index) => (
                <LegendItem
                  label={data.fruit}
                  key={index}
                  color={data.frontColor}
                />
              ))}
            </View>

            <Text
              style={{
                marginTop: 10,
                fontSize: 16,
                fontFamily: FONTS.regular,
                textAlign: "center",
              }}
            >
              To get deeper insights, make sure that you run the prediction with
              "Explainable (XAI)" enabled get some explanation.
            </Text>
            {/* {data.prediction.explanation ? (
              <Button
                title="Explain"
                Icon={
                  <MaterialIcons
                    name={"auto-fix-high"}
                    size={24}
                    color={COLORS.white}
                  />
                }
                style={{
                  width: "100%",
                  backgroundColor: COLORS.tertiary,
                  marginVertical: 10,
                  borderColor: COLORS.tertiary,
                  height: 60,
                }}
                titleStyle={{ marginLeft: 5 }}
                onPress={() => {
                  explanationBottomSheetRef.current?.present();
                }}
              />
            ) : ( */}
            <Text
              style={{
                marginTop: 10,
                fontSize: 16,
                fontFamily: FONTS.regular,
                color: COLORS.red,
                textAlign: "center",
              }}
            >
              No explanation for this prediction.
            </Text>
            {/* )} */}
          </Card>
        </Animated.View>

        <Animated.View entering={SlideInLeft.duration(200).delay(200)}>
          <Card style={[styles.card]}>
            <View
              style={{
                backgroundColor: COLORS.secondary,
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                padding: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.white,
                }}
              >
                {dayjs(new Date(data.date)).fromNow()} ago
              </Text>
            </View>
            <Text
              style={{
                fontFamily: FONTS.bold,
                fontSize: 20,
                marginTop: 10,
              }}
            >
              Condition Prediction for "
              {data.prediction.fruit_prediction.class_label}"
            </Text>

            {data.prediction.condition_prediction.class_label
              .toLowerCase()
              .trim() === "fresh" ? (
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 14,
                  color: COLORS.tertiary,
                }}
              >
                Based on the product detected as "
                {data.prediction.fruit_prediction.class_label}", the product is
                predicted to be "
                {data.prediction.condition_prediction.class_label}" with{" "}
                {(
                  data.prediction.condition_prediction.probability * 100
                ).toFixed(0)}
                % confidence.
              </Text>
            ) : (
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 14,
                  color: COLORS.red,
                }}
              >
                Based on the product detected as "
                {data.prediction.fruit_prediction.class_label}", the product is
                predicted to be "
                {data.prediction.condition_prediction.class_label}" with{" "}
                {(
                  data.prediction.condition_prediction.probability * 100
                ).toFixed(0)}
                % confidence.
              </Text>
            )}

            <View
              style={{
                paddingBottom: 30,
                marginTop: 20,
              }}
            >
              <BarChart
                barWidth={50}
                noOfSections={3}
                barBorderRadius={4}
                minHeight={5}
                frontColor={COLORS.gray}
                data={plotsData.condition}
                yAxisThickness={0}
                xAxisThickness={0}
                width={300}
                isAnimated
                animationDuration={300}
                gradientColor={COLORS.red}
                xAxisLabelTextStyle={{
                  fontFamily: FONTS.bold,
                  color: COLORS.black,
                }}
                yAxisTextStyle={{
                  fontFamily: FONTS.bold,
                  color: COLORS.black,
                }}
                yAxisLabelSuffix="%"
                showLine
                rotateLabel
                roundToDigits={1}
                lineConfig={{
                  curved: true,
                  color: COLORS.secondary,
                  curveType: CurveType.QUADRATIC,
                  isAnimated: true,
                  dataPointsColor: COLORS.red,
                  animationDuration: 300,
                  thickness: 2,
                }}
              />
            </View>
            <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              {plotsData.condition.map((data, index) => (
                <LegendItem
                  label={data.condition}
                  key={index}
                  color={data.frontColor}
                />
              ))}
            </View>
            <Text
              style={{
                marginTop: 10,
                fontSize: 16,
                fontFamily: FONTS.regular,
                textAlign: "center",
              }}
            >
              To get deeper insights, make sure that you run the prediction with
              "Explainable (XAI)" enabled get some explanation.
            </Text>
            {/* {data.prediction.explanation ? (
              <Button
                title="Explain"
                Icon={
                  <MaterialIcons
                    name={"auto-fix-high"}
                    size={24}
                    color={COLORS.white}
                  />
                }
                style={{
                  width: "100%",
                  backgroundColor: COLORS.tertiary,
                  marginVertical: 10,
                  borderColor: COLORS.tertiary,
                  height: 60,
                }}
                titleStyle={{ marginLeft: 5 }}
                onPress={() => {
                  explanationBottomSheetRef.current?.present();
                }}
              />
            ) : ( */}
            <Text
              style={{
                marginTop: 10,
                fontSize: 16,
                fontFamily: FONTS.regular,
                color: COLORS.red,
                textAlign: "center",
              }}
            >
              No explanation for this prediction.
            </Text>
            {/* )} */}
          </Card>
        </Animated.View>

        <Animated.View entering={SlideInRight.duration(200).delay(200)}>
          <Card
            style={[
              styles.card,
              {
                height: 250,
              },
            ]}
          >
            <View
              style={{
                backgroundColor: COLORS.secondary,
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                padding: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.white,
                }}
              >
                {dayjs(new Date(data.date)).fromNow()} ago
              </Text>
            </View>
            <Text
              style={{
                fontFamily: FONTS.bold,
                fontSize: 20,
              }}
            >
              Prediction Summary
            </Text>

            {data.prediction.condition_prediction.class_label
              .trim()
              .toLocaleLowerCase() === "fresh" ? (
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 14,
                  color: COLORS.tertiary,
                }}
              >
                {`Based on the "${data.prediction.fruit_prediction.class_label}" image provided, the "${data.prediction.fruit_prediction.class_label}" is "${data.prediction.condition_prediction.class_label}" with ${(data.prediction.condition_prediction.probability * 100).toFixed(0)}% confidence.`}
              </Text>
            ) : (
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 14,
                  color: COLORS.red,
                }}
              >
                {`Based on the "${data.prediction.fruit_prediction.class_label}" image provided, the "${data.prediction.fruit_prediction.class_label}" has "${data.prediction.condition_prediction.class_label}" with ${(data.prediction.condition_prediction.probability * 100).toFixed(0)}% confidence.`}
              </Text>
            )}

            {data.prediction.condition_prediction.class_label
              .trim()
              .toLocaleLowerCase() === "fresh" ? (
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: 16,
                  color: COLORS.tertiary,
                  marginTop: 40,
                  textAlign: "center",
                }}
              >
                The product is fresh and safe for consumption. It is recommended
                to consume the product within a reasonable time frame to ensure
                optimal freshness and quality.
              </Text>
            ) : (
              <Button
                title="Scan Product QR Code"
                Icon={
                  <MaterialIcons
                    name="qr-code-scanner"
                    size={26}
                    color={COLORS.white}
                  />
                }
                style={{
                  width: "100%",
                  backgroundColor: COLORS.tertiary,
                  marginTop: 40,
                  borderColor: COLORS.tertiary,
                  height: 60,
                }}
                titleStyle={{ marginLeft: 5 }}
                onPress={() => {
                  router.navigate({
                    pathname: "/(common)/scanner",
                  });
                }}
              />
            )}
          </Card>
        </Animated.View>

        <Card
          style={{
            backgroundColor: COLORS.white,
            width: "100%",
            maxWidth: 500,
            alignSelf: "center",
            shadowOffset: { width: 2, height: 2 },
            elevation: 1,
            shadowColor: COLORS.tertiary,
            shadowOpacity: 0.35,
            shadowRadius: 2,
            padding: 20,
            gap: 20,
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: FONTS.bold,
                fontSize: 20,
              }}
            >
              Want to try another Product Image?
            </Text>
            <Text
              style={{
                fontFamily: FONTS.regular,
                color: COLORS.black,
                fontSize: 14,
              }}
            >
              Change the product image or try to take another clear image and
              see the results.
            </Text>
          </View>
          <Button
            title="Scan another Product"
            Icon={
              <MaterialIcons
                name="online-prediction"
                size={26}
                color={COLORS.white}
              />
            }
            style={{
              width: "100%",
              backgroundColor: COLORS.tertiary,
              marginVertical: 10,
              borderColor: COLORS.tertiary,
              height: 60,
            }}
            titleStyle={{ marginLeft: 5 }}
            onPress={() => {
              if (router.canGoBack()) router.back();
              router.navigate({
                pathname: "/(common)/predict",
              });
            }}
          />
        </Card>
      </ScrollView>
    </ImageBackground>
  );
};

export default Page;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.main,
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
    shadowOffset: { width: 2, height: 2 },
    elevation: 1,
    shadowColor: COLORS.tertiary,
    shadowOpacity: 0.35,
    shadowRadius: 2,
    padding: 20,
    overflow: "hidden",
  },
  badge: {
    alignSelf: "center",
    position: "absolute",
    backgroundColor: COLORS.tertiary,
    borderRadius: 999,
    shadowOffset: { width: 2, height: 2 },
    elevation: 1,
    shadowColor: COLORS.tertiary,
    shadowOpacity: 0.35,
    shadowRadius: 2,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 5,
    top: -10,
    paddingHorizontal: 30,
  },
});
