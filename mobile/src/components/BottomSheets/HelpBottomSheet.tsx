import { APP_NAME, COLORS, FONTS } from "@/src/constants";
import { useSettingsStore } from "@/src/store/settingsStore";
import { onImpact } from "@/src/utils";
import { Ionicons } from "@expo/vector-icons";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  useBottomSheetModal,
} from "@gorhom/bottom-sheet";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import * as Constants from "expo-constants";

const HelpBottomSheet = React.forwardRef<BottomSheetModal, {}>(({}, ref) => {
  const snapPoints = React.useMemo(() => ["50%"], []);
  const { dismiss } = useBottomSheetModal();
  const { settings } = useSettingsStore();

  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={snapPoints}
      index={0}
      enablePanDownToClose={false}
      enableOverDrag={false}
      handleComponent={null}
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
        />
      )}
    >
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
        stickyHeaderIndices={[0]}
        stickyHeaderHiddenOnScroll
        StickyHeaderComponent={(props) => (
          <View
            style={{
              paddingTop: 50,
              paddingBottom: 10,
              justifyContent: "space-between",
              flexDirection: "row",
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontFamily: FONTS.bold,
                marginBottom: 10,
              }}
            >
              Help
            </Text>
            <TouchableOpacity
              style={{
                width: 30,
                height: 30,
                backgroundColor: COLORS.main,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 30,
              }}
              hitSlop={20}
              onPress={async () => {
                if (settings.haptics) {
                  await onImpact();
                }
                dismiss();
              }}
            >
              <Ionicons name="close" size={24} color="black" />
            </TouchableOpacity>
          </View>
        )}
      >
        <Text
          style={{
            fontSize: 20,
            fontFamily: FONTS.bold,
            marginBottom: 10,
          }}
        >
          Help
        </Text>

        <Text
          style={{
            fontFamily: FONTS.regular,
            fontSize: 18,
          }}
        >
          {APP_NAME} is a mobile application that helps you check whether a
          fruit or vegetable is fresh or rotten and, where needed, link that
          result to supply chain information through QR code scanning. This
          guide explains how to use the app step by step.
          {"\n\n"}
          Before you begin, make sure your device camera is working, that you
          have allowed {APP_NAME} to access the camera, and that there is enough
          light around the produce you want to scan. Good lighting and a clean
          background give the most reliable predictions.
          {"\n\n"}
          To classify a fruit or vegetable, open {APP_NAME} and select the scan
          option from the home screen. Point the camera at a single piece of
          produce, keeping it centred in the frame and clearly visible. You may
          also choose to upload an image from your device gallery instead of
          capturing a new one.
          {"\n\n"}
          Once an image is submitted, the model will analyse it and return a
          prediction. The result includes the produce type identified by the
          system, the freshness condition, either fresh or rotten, and a
          confidence score that shows how certain the model is about the result.
          The range of fruits and vegetables supported by {APP_NAME} may expand
          over time as new produce types are added.
          {"\n\n"}
          If the produce is classified as fresh, {APP_NAME} will record the
          inspection as acceptable. You may continue scanning the next item or
          close the session. No further supply chain action is required for
          fresh items.
          {"\n\n"}
          If the produce is classified as rotten, {APP_NAME} will prompt you to
          scan the QR code attached to that product or batch. Position the QR
          code clearly within the scanner frame until the code is recognised. If
          the QR code is damaged, faded, or missing, you may enter the batch
          number manually where this option is available.
          {"\n\n"}
          After scanning the QR code, {APP_NAME} will display the supply chain
          information linked to that item. This may include the product ID,
          produce type, batch number, supplier or farm name, harvest date,
          delivery date, storage location, expiry estimate, and retail branch or
          warehouse identifier. Review this information carefully before
          confirming any action.
          {"\n\n"}
          You may then select one or more supply chain actions, such as marking
          the item as damaged, updating inventory records, generating a spoilage
          report, recommending removal from the shelf or storage area, or
          notifying the supplier or retail manager. The selected actions will be
          recorded against the batch in the connected database.
          {"\n\n"}
          To view past inspections, open the history or records section of{" "}
          {APP_NAME}. Each entry shows the date and time of the inspection, the
          produce type, the freshness result, the confidence score, and any
          QR-linked batch information that was retrieved.
          {"\n\n"}
          Supply chain managers and quality-control officers may also access a
          separate dashboard linked to {APP_NAME} to review spoilage trends,
          identify problematic batches or suppliers, and download reports for
          further analysis. Dashboard access is managed separately from the
          mobile app.
          {"\n\n"}
          For best results, scan one piece of produce at a time, avoid cluttered
          backgrounds, hold the camera steady, and make sure the produce fills a
          reasonable portion of the frame. Very small, blurred, or obstructed
          images may reduce the accuracy of the prediction.
          {"\n\n"}
          The predictions provided by {APP_NAME} are intended to support your
          decision-making, not replace it. Where spoilage, contamination, or
          quality concerns are severe, consult a qualified quality-control
          officer, food safety inspector, or agricultural expert before taking
          final action.
          {"\n\n"}
          If you experience errors, unexpected results, or difficulty scanning,
          check your camera permissions, your internet connection where
          required, and the lighting around the produce. Restarting the app or
          updating to the latest version may also resolve common issues.
          {"\n\n"}
          By following these steps, you can use {APP_NAME} to inspect produce
          quickly, log spoilage events accurately, and support better supply
          chain decisions across your farm, warehouse, or retail environment.
        </Text>
        <Text
          style={{
            color: COLORS.secondary,
            fontFamily: FONTS.regular,
            marginTop: 50,
            textAlign: "center",
          }}
        >
          {Constants.default.expoConfig?.name} • Version:{" "}
          {Constants.default.expoConfig?.version}
        </Text>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

export default HelpBottomSheet;
