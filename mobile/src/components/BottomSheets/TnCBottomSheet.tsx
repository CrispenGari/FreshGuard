import { APP_NAME, COLORS, FONTS } from "@/src/constants";
import { useSettingsStore } from "@/src/store/settingsStore";
import { onImpact } from "@/src/utils";
import { Ionicons } from "@expo/vector-icons";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  useBottomSheetModal,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import * as Constants from "expo-constants";

const TnCBottomSheet = React.forwardRef<BottomSheetModal, {}>(({}, ref) => {
  const snapPoints = React.useMemo(() => ["60%"], []);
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
              Terms & Conditions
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
            color: COLORS.transparent,
          }}
        >
          Terms & Conditions
        </Text>

        <Text
          style={{
            fontFamily: FONTS.regular,
            fontSize: 18,
            lineHeight: 26,
          }}
        >
          {APP_NAME} is a mobile-based agricultural and supply chain
          decision-support application designed to detect the freshness
          condition of a wide range of fruits and vegetables using AI-powered
          image analysis, combined with QR code scanning for product
          traceability.
          {"\n\n"}
          By using {APP_NAME}, you agree to use the app responsibly and only for
          agricultural, retail, supply chain, educational, research, or
          decision-support purposes. The app should not be used to upload
          harmful, misleading, offensive, unlawful, or unrelated content.
          {"\n\n"}
          {APP_NAME} allows users to capture or upload images of fruits and
          vegetables for freshness classification. The system identifies the
          produce type and then determines whether the item is fresh or rotten.
          Where a product is flagged as rotten, the user may scan the associated
          QR code to retrieve batch and supply chain information linked to that
          product.
          {"\n\n"}
          The predictions, confidence scores, freshness classifications, and
          supply chain recommendations provided by {APP_NAME} are intended to
          support decision-making. They should not be treated as final or
          professional quality-control judgments.
          {"\n\n"}
          Users remain responsible for how they interpret and act on the results
          provided by the app. Where spoilage, contamination, or quality
          concerns are severe, users should consult qualified quality-control
          officers, food safety inspectors, agricultural extension officers, or
          relevant experts before taking commercial or operational decisions.
          {"\n\n"}
          {APP_NAME} does not guarantee that all predictions will be correct,
          complete, or suitable for every storage, retail, or farming condition.
          The list of fruits and vegetables supported by {APP_NAME} may change
          over time as new produce types, datasets, or model versions are added.
          Model performance may be affected by image quality, lighting,
          background noise, ripeness stage, spoilage severity, camera angle,
          variety differences within the same produce type, and visual
          similarity between fresh and early-stage rotten samples.
          {"\n\n"}
          QR code information displayed by {APP_NAME} reflects data recorded in
          the connected supply chain database at the time of scanning.{" "}
          {APP_NAME} does not guarantee the accuracy, completeness, or
          timeliness of batch records supplied by farms, suppliers, warehouses,
          or retail partners. Users should verify critical information with the
          responsible supplier or supply chain manager before relying on it.
          {"\n\n"}
          Supply chain actions triggered through {APP_NAME}, including inventory
          updates, spoilage reports, removal recommendations, and supplier
          notifications, are intended to assist operational workflows. Final
          responsibility for acting on, ignoring, or escalating these actions
          remains with the user and their organisation.
          {"\n\n"}
          You may not use {APP_NAME} to upload images that infringe copyright,
          violate privacy, contain harmful material, or disrupt the operation of
          the platform, backend service, or supply chain database. You may not
          attempt to tamper with QR codes, batch records, or inventory data in a
          manner that misrepresents product quality or origin.
          {"\n\n"}
          {APP_NAME} may not require user authentication for basic scanning
          features. However, users are expected to use the app in a lawful and
          respectful manner and avoid uploading private, personal, or unrelated
          images. Where the app is used in a commercial supply chain
          environment, additional access controls or user accounts may apply.
          {"\n\n"}
          We reserve the right to restrict, suspend, or modify access to the app
          or its services if misuse, abuse, technical risk, or violation of
          these Terms & Conditions is identified.
          {"\n\n"}
          By continuing to use {APP_NAME}, you agree to these Terms &
          Conditions. These terms may be updated from time to time to reflect
          improvements to the app, changes in services, legal requirements, or
          platform policies.
        </Text>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

export default TnCBottomSheet;
