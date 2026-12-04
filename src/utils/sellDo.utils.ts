import axios from "axios";
import qs from "qs";

export const sendToSellDoChannelPartner = async (data: any) => {
  try {
    const payload = {
      api_key: process.env.SELLDO_API_KEY,
      "sell_do[form][lead][name]": data.name,
      "sell_do[form][lead][email]": data.email,
      "sell_do[form][lead][phone]": data.phone,
      "sell_do[form][note][content]": data.message,
      "sell_do[campaign][srd]": process.env.SELLDO_CAMPAIGN_ID,
      "sell_do[form][custom][custom_company_name]": data.companyName,
      "sell_do[form][custom][custom_company_address]": data.companyAddress,
      "sell_do[form][custom][custom_organization_type]": data.organizationType,
      "sell_do[form][custom][custom_rera_certificate_number]":
        data.reraCertificateNo,
    };

    const queryString = qs.stringify(payload, { encode: true });

    const url = `${process.env.SELLDO_BASE_URL}?${queryString}`;
    const response = await axios.post(url);
    return response.data;
  } catch (error: any) {
    console.error("Sell.do Error:", error?.response?.data || error.message);
    throw new Error("Sell.do API failed");
  }
};

export const sendToSellDoContactUs = async (data: any) => {
  try {
    const payload = {
      api_key: process.env.SELLDO_API_KEY,
      "sell_do[form][lead][name]": data.name,
      "sell_do[form][lead][email]": data.email,
      "sell_do[form][lead][phone]": data.phone,
      "sell_do[form][note][content]": data.message,
      "sell_do[form][address][city]": data.city,
      "sell_do[campaign][srd]": process.env.SELLDO_CAMPAIGN_ID,
    };

    const queryString = qs.stringify(payload, { encode: true });

    const url = `${process.env.SELLDO_BASE_URL}?${queryString}`;
    const response = await axios.post(url);
    return response.data;
  } catch (error: any) {
    console.error("Sell.do Error:", error?.response?.data || error.message);
    throw new Error("Sell.do API failed");
  }
};

export const sendToSellDoSiteVisit = async (data: any) => {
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
    const response = await axios.post(url);
    return response.data;
  } catch (error: any) {
    console.error("Sell.do Error:", error?.response?.data || error.message);
    throw new Error("Sell.do API failed");
  }
};
