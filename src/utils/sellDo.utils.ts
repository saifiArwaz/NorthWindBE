import axios from "axios";
import qs from "qs";

export interface SellDoEnquiryData {
  name: string;
  email: string;
  phone: string;
  message: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  campaign_name?: string;
  utm_term?: string;
  utm_content?: string;
}


export const sendToSellDo = async (data: SellDoEnquiryData) => {
  try {
    const payload = {
      api_key: process.env.SELLDO_API_KEY,
      "sell_do[form][lead][name]": data.name,
      "sell_do[form][lead][email]": data.email,
      "sell_do[form][lead][phone]": data.phone,
      "sell_do[form][note][content]": data.message,
      "sell_do[campaign][srd]": process.env.SELLDO_CAMPAIGN_ID,
      "sell_do[analytics][utm_source]": data.utm_source,
      "sell_do[analytics][utm_medium]": data.utm_medium,
      "sell_do[analytics][utm_campaign]": data.utm_campaign,
      "sell_do[analytics][campaign_name]": data.campaign_name,
      "sell_do[analytics][utm_term]": data.utm_term,
      "sell_do[analytics][utm_content]": data.utm_content,
    };

    const queryString = qs.stringify(payload, { encode: true });
    const url = `${process.env.SELLDO_BASE_URL}?${queryString}`;

    console.log("========== SELL.DO REQUEST ==========");
    console.log("Lead Name:", data.name);
    console.log("Lead Phone:", data.phone);
    console.log("Lead Email:", data.email);
    console.log("=====================================");

    const response = await axios.post(url, undefined, {
      timeout: 10000,
    });

    const result = response.data;

    console.log("========== SELL.DO RESPONSE ==========");
    console.log(JSON.stringify(result, null, 2));
    console.log("======================================");

    if (result?.sell_do_lead_id && (!result.error || result.error.length === 0)) {
      return {
        success: true,
        message: result.selldo_lead_details?.lead_already_exists
          ? "Lead already exists in Sell.Do."
          : "Lead successfully submitted to Sell.Do.",
      };
    }

    return {
      success: false,
      message: "Sell.Do could not create the lead.",
    };

  } catch (error: any) {
    console.error("========== SELL.DO ERROR ==========");

    console.error("Error Message:", error.message);
    console.error("Status Code:", error.response?.status);
    console.error(
      "Error Response:",
      JSON.stringify(error.response?.data, null, 2)
    );

    console.error("===================================");

    return {
      success: false,
      message: "Failed to submit lead to Sell.Do.",
    };
  }
};
