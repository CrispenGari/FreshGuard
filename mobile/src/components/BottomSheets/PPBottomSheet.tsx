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
const PPBottomSheet = React.forwardRef<BottomSheetModal, {}>(({}, ref) => {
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
              Privacy Policy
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
          Privacy Policy
        </Text>

        <Text
          style={{
            fontFamily: FONTS.regular,
            fontSize: 18,
            lineHeight: 26,
          }}
        >
          {APP_NAME} is a mobile-based application that uses AI-powered image
          analysis and QR code scanning to detect the freshness condition of a
          wide range of fruits and vegetables and to support retail supply chain
          decisions. This Privacy Policy explains how {APP_NAME} handles
          information when you use the app.
          {"\n\n"}
          {APP_NAME} is designed to operate with minimal collection of personal
          information. The app does not require you to create an account,
          provide your name, email address, or any other identifying details in
          order to use the core scanning and classification features.
          {"\n\n"}
          When you capture or upload an image of a fruit or vegetable, the image
          is processed for the purpose of identifying the produce type and
          predicting whether it is fresh or rotten. Image processing may occur
          on your device or on a secure backend service, depending on the
          deployment mode in use. Images submitted for classification are used
          solely for prediction and are not used to identify you as an
          individual.
          {"\n\n"}
          When you scan a QR code attached to a product or batch, {
            APP_NAME
          }{" "}
          retrieves supply chain information such as product ID, produce type,
          batch number, supplier or farm name, harvest date, delivery date,
          storage location, expiry estimate, and retail branch or warehouse
          identifier. This information relates to the product and the supply
          chain, not to you as a user.
          {"\n\n"}
          When you log an inspection, mark a product as spoiled, or generate a
          spoilage report, {APP_NAME} may store the prediction result,
          confidence score, scan timestamp, QR-linked batch information, and the
          recommended action. These records are kept to support inventory
          accuracy, traceability, supplier accountability, and quality-control
          reporting.
          {"\n\n"}
          {APP_NAME} may request access to your device camera to capture images
          of produce and to scan QR codes. Camera access is used only while the
          relevant scanning feature is active. {APP_NAME} does not record video,
          audio, or background imagery outside of the scanning workflow.
          {"\n\n"}
          {APP_NAME} may request access to your device storage if you choose to
          upload an existing image instead of capturing a new one. Only the
          image you select is read by the app, and it is used only for
          classification.
          {"\n\n"}
          {APP_NAME} may collect limited technical information such as device
          type, operating system version, app version, and anonymous usage
          events. This information is used to diagnose errors, monitor model
          performance in real conditions, and improve the app. It is not used to
          identify you personally.
          {"\n\n"}
          {APP_NAME} may communicate with a backend service to retrieve
          QR-linked batch information, submit spoilage reports, update inventory
          records, and notify suppliers or supply chain managers. Data
          transmitted between the app and the backend is intended to be sent
          over secure channels. However, no method of transmission or storage is
          completely secure, and users should not rely on the app for highly
          sensitive information.
          {"\n\n"}
          {APP_NAME} does not sell, rent, or trade your information to third
          parties. Supply chain information collected through QR scanning and
          spoilage reporting may be shared with the operator of the supply chain
          database, including farm or supplier representatives, warehouse staff,
          retail managers, and quality-control officers, for legitimate
          operational purposes.
          {"\n\n"}
          Inspection records, spoilage reports, and QR-linked batch data may be
          retained for the period required to support traceability, supplier
          performance tracking, audit, and food safety review. Images submitted
          for classification may be retained only for the period needed to
          generate the prediction and any associated explanation, unless you
          explicitly consent to their use for model improvement.
          {"\n\n"}
          {APP_NAME} is not intended for use by children. The app is intended
          for use by farmers, retail staff, warehouse personnel, supply chain
          managers, students, researchers, and other adults engaged in
          agricultural or supply chain activities.
          {"\n\n"}
          You are responsible for the images and content you submit through{" "}
          {APP_NAME}. You should not upload images that contain personal
          information, identifiable individuals, sensitive documents, or content
          unrelated to fruits, vegetables, produce quality, or supply chain
          inspection.
          {"\n\n"}
          This Privacy Policy may be updated from time to time to reflect
          changes in the app, in supply chain integrations, in legal
          requirements, or in platform policies. Continued use of {
            APP_NAME
          }{" "}
          after such updates indicates your acceptance of the revised Privacy
          Policy.
          {"\n\n"}
          By using {APP_NAME}, you acknowledge that you have read and understood
          this Privacy Policy and agree to the handling of information as
          described above.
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

export default PPBottomSheet;
