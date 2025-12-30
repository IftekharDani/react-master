import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://media.istockphoto.com/id/1435983029/vector/food-delivery-logo-images.jpg?s=612x612&w=0&k=20&c=HXPxcjOxUiW4pMW1u9E0k2dJYQOU37a_0qZAy3so8fY="
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {
  const { info } = props.resData.card.card;
  const {
    name,
    cloudinaryImageId,
    cuisines,
    costForTwoMessage,
    avgRating,
    sla,
  } = info;
  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        alt={props.resData.resName}
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/" +
          cloudinaryImageId
        }
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{costForTwoMessage}</h4>
      <h4>{avgRating} Stars</h4>
      <h4>{sla.deliveryTime} minutes</h4>
    </div>
  );
};

const resultList = [
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "1030798",
          name: "Thalaiva Biryani",
          city: "10",
          slugs: {
            restaurant:
              "thalaiva-biryani-near-aashka-multispeciality-hospital-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/2/8bf3bbe1-bccf-4067-9340-4ef0ce3caf28_4928d658-b637-4deb-8c57-b975167aaf4e.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "40000",
          costForTwoMessage: "₹400 FOR TWO",
          cuisines: [
            "Biryani",
            "Mughlai",
            "Lucknowi",
            "Hyderabadi",
            "Kebabs",
            "Desserts",
            "Beverages",
          ],
          avgRating: 4.3,
          feeDetails: {},
          parentId: "582792",
          avgRatingString: "4.3",
          totalRatingsString: "404",
          promoted: true,
          adTrackingId:
            "cid=ffd9dd1d-23ee-4df3-83f3-65bcf24f8542~p=0~adgrpid=ffd9dd1d-23ee-4df3-83f3-65bcf24f8542#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1030798~plpr=SEARCH#RESTAURANT~st=biryani~eid=2811450a-9ad3-457a-b494-90cd02696b2c~srvts=1767075395803",
          sla: {
            deliveryTime: 25,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹89",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "ffd9dd1d-23ee-4df3-83f3-65bcf24f8542",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=ffd9dd1d-23ee-4df3-83f3-65bcf24f8542~p=0~adgrpid=ffd9dd1d-23ee-4df3-83f3-65bcf24f8542#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1030798~plpr=SEARCH#RESTAURANT~st=biryani~eid=2811450a-9ad3-457a-b494-90cd02696b2c~srvts=1767075395803"}',
          objectValue: "1030798",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "1030798",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "51453",
          name: "Banerjee'S Alfa Restaurant",
          city: "10",
          slugs: {
            restaurant: "alfa-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/2/20/430d3809-0ebc-4620-917c-bfe9b8d9921f_51ddd958-a54d-43d6-8c80-3d75f118df3f.jpg",
          address: "316/317,316-Shopping Centre, Sector 17, Gandhinagar",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "40000",
          costForTwoMessage: "₹400 FOR TWO",
          cuisines: [
            "Seafood",
            "Mughlai",
            "North Indian",
            "Biryani",
            "Fast Food",
          ],
          avgRating: 4.5,
          feeDetails: {},
          parentId: "41202",
          avgRatingString: "4.5",
          totalRatingsString: "19K+",
          sla: {
            deliveryTime: 20,
            minDeliveryTime: 20,
            maxDeliveryTime: 25,
            lastMileTravel: 1.7,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "20-25 MINS",
            lastMileTravelString: "1.7 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "android/static-assets/icons/big_rx.png",
                description: "bolt!",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹19",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.1",
              ratingCount: "2.1K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "51453",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "51453",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "156086",
          name: "The Good Bowl",
          city: "10",
          slugs: {
            restaurant: "the-good-bowl-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/4/23/c8c1a7a9-eea5-4d5d-bd39-f4ce4d772e08_94b5e658-5de2-4119-97c9-a24c893dc284.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: ["Biryani", "Pastas", "Punjabi", "Desserts", "Beverages"],
          avgRating: 4.4,
          feeDetails: {},
          parentId: "7918",
          avgRatingString: "4.4",
          totalRatingsString: "4.6K+",
          promoted: true,
          adTrackingId:
            "cid=8fd7fdcd-afc8-4442-ba5d-1f6b19098462~p=3~adgrpid=8fd7fdcd-afc8-4442-ba5d-1f6b19098462#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=156086~plpr=SEARCH#RESTAURANT~st=biryani~eid=e00facbb-9c1f-4bca-93b0-a9c3826c5e8e~srvts=1767075395803",
          sla: {
            deliveryTime: 29,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "₹300 OFF",
            subHeader: "ABOVE ₹999",
            discountTag: "FLAT DEAL",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "8fd7fdcd-afc8-4442-ba5d-1f6b19098462",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=8fd7fdcd-afc8-4442-ba5d-1f6b19098462~p=3~adgrpid=8fd7fdcd-afc8-4442-ba5d-1f6b19098462#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=156086~plpr=SEARCH#RESTAURANT~st=biryani~eid=e00facbb-9c1f-4bca-93b0-a9c3826c5e8e~srvts=1767075395803"}',
          objectValue: "156086",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "156086",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "198360",
          name: "The Biryani Life",
          city: "10",
          slugs: {
            restaurant:
              "the-biryani-life-swagat-rainforest-2-village-kudasan-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/5/11/4c5f81d6-b2b8-4505-923e-68e5eb063fad_c058b7a1-8d55-45ea-9ce0-587452754772.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: [
            "Biryani",
            "Mughlai",
            "Lucknowi",
            "Hyderabadi",
            "Kebabs",
            "Desserts",
            "Beverages",
          ],
          avgRating: 4.3,
          feeDetails: {},
          parentId: "8496",
          avgRatingString: "4.3",
          totalRatingsString: "4.7K+",
          sla: {
            deliveryTime: 29,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹99",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "198360",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "198360",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "62992",
          name: "LunchBox - Meals and Thalis",
          city: "10",
          slugs: {
            restaurant:
              "lunchbox-swagat-rainforest-2-village-kudasan-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/14/a35935be-1b96-4545-ae39-f99c54726c1b_135107d9-8c47-4dc4-acef-3f462bfc254a.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: ["Thalis", "North Indian", "Biryani"],
          avgRating: 4.2,
          feeDetails: {},
          parentId: "4925",
          avgRatingString: "4.2",
          totalRatingsString: "12K+",
          promoted: true,
          adTrackingId:
            "cid=b11ca84f-5119-4939-82fc-ce87e36eb672~p=5~adgrpid=b11ca84f-5119-4939-82fc-ce87e36eb672#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=62992~plpr=SEARCH#RESTAURANT~st=biryani~eid=e9eb84cc-a58f-4d3f-a8c2-79b7cc9df69c~srvts=1767075395803",
          sla: {
            deliveryTime: 31,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "High%20Protein/rx%20tag%205.png",
                description: "High Protein",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹99",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "b11ca84f-5119-4939-82fc-ce87e36eb672",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=b11ca84f-5119-4939-82fc-ce87e36eb672~p=5~adgrpid=b11ca84f-5119-4939-82fc-ce87e36eb672#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=62992~plpr=SEARCH#RESTAURANT~st=biryani~eid=e9eb84cc-a58f-4d3f-a8c2-79b7cc9df69c~srvts=1767075395803"}',
          objectValue: "62992",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "62992",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "45528",
          name: "Behrouz Biryani",
          city: "10",
          slugs: {
            restaurant:
              "behrouz-biryani-swagat-rainforest-2-village-kudasan-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/4/23/464c2063-5470-4dca-87a1-c4392568cb6b_afef8e9d-4c3b-4d63-a24e-941e6fa6e798.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: [
            "Biryani",
            "North Indian",
            "Kebabs",
            "Mughlai",
            "Beverages",
            "Desserts",
          ],
          avgRating: 4.4,
          feeDetails: {},
          parentId: "1803",
          avgRatingString: "4.4",
          totalRatingsString: "8.9K+",
          sla: {
            deliveryTime: 31,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "Rxawards/_CATEGORY-Biryani.png",
                description: "Delivery!",
              },
              {
                imageId: "newg.png",
                description: "Gourmet",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹99",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "45528",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "45528",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "575007",
          name: "Veg Darbar by Behrouz Biryani",
          city: "10",
          slugs: {
            restaurant:
              "veg-daawat-by-behrouz-swagat-rainforest-2-village-kudasan-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/4/23/2d7a1551-11f5-43eb-80ee-16770ec2bc98_30ef6f32-5e94-4456-8e93-3b999a287c9d.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "70000",
          costForTwoMessage: "₹700 FOR TWO",
          cuisines: [
            "Biryani",
            "North Indian",
            "Kebabs",
            "Mughlai",
            "Beverages",
            "Desserts",
          ],
          avgRating: 4.2,
          feeDetails: {},
          parentId: "344904",
          avgRatingString: "4.2",
          totalRatingsString: "93",
          promoted: true,
          adTrackingId:
            "cid=a70bc6b2-b9bd-4c36-b486-f143370b28c1~p=6~adgrpid=a70bc6b2-b9bd-4c36-b486-f143370b28c1#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=575007~plpr=SEARCH#RESTAURANT~st=biryani~eid=8c539cd7-0a49-4742-9e77-db1445d34d14~srvts=1767075395803",
          sla: {
            deliveryTime: 35,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹99",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "a70bc6b2-b9bd-4c36-b486-f143370b28c1",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=a70bc6b2-b9bd-4c36-b486-f143370b28c1~p=6~adgrpid=a70bc6b2-b9bd-4c36-b486-f143370b28c1#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=575007~plpr=SEARCH#RESTAURANT~st=biryani~eid=8c539cd7-0a49-4742-9e77-db1445d34d14~srvts=1767075395803"}',
          objectValue: "575007",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            qrEnabled: "false",
            restaurant_id: "575007",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "223052",
          name: "Blue Berry Restaurant",
          city: "10",
          slugs: {
            restaurant: "blue-berry-restaurant-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "fuy6vh0wazr0vhs4e3zt",
          address:
            "Plot No. 316, Above Indian Bank, 1st Floor, Sector 16, Gh-4, Gandhinagar 382016,Gujarat",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "25000",
          costForTwoMessage: "₹250 FOR TWO",
          cuisines: ["North Indian", "Punjabi", "Continental", "Chinese"],
          avgRating: 4.6,
          feeDetails: {},
          parentId: "47990",
          avgRatingString: "4.6",
          totalRatingsString: "3.6K+",
          sla: {
            deliveryTime: 18,
            minDeliveryTime: 15,
            maxDeliveryTime: 20,
            lastMileTravel: 2.7,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "15-20 MINS",
            lastMileTravelString: "2.7 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹69",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.3",
              ratingCount: "1.7K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "223052",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "223052",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "1053775",
          name: "Honest Bowl",
          city: "10",
          slugs: {
            restaurant:
              "honest-bowl-near-aashka-multispeciality-hospital-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/24/5a26aa89-ea7c-4be3-9caf-cf9c45108c82_0d225cf3-794d-418e-858c-d15a7aadd1f1.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Near Aashka Multispeciality Hospital",
          areaName: "Gandhinagar",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: ["North Indian", "High Protein", "Biryani"],
          avgRating: 4.3,
          feeDetails: {},
          parentId: "612552",
          avgRatingString: "4.3",
          totalRatingsString: "217",
          promoted: true,
          adTrackingId:
            "cid=d9652827-6cbd-4474-bb1e-801591a5ae12~p=7~adgrpid=d9652827-6cbd-4474-bb1e-801591a5ae12#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1053775~plpr=SEARCH#RESTAURANT~st=biryani~eid=6e08f91d-43c4-4f45-be9e-ec980b678443~srvts=1767075395803",
          sla: {
            deliveryTime: 28,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "High%20Protein/rx%20tag%205.png",
                description: "High Protein",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "₹125 OFF",
            subHeader: "ABOVE ₹399",
            discountTag: "FLAT DEAL",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "d9652827-6cbd-4474-bb1e-801591a5ae12",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=d9652827-6cbd-4474-bb1e-801591a5ae12~p=7~adgrpid=d9652827-6cbd-4474-bb1e-801591a5ae12#ag14~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1053775~plpr=SEARCH#RESTAURANT~st=biryani~eid=6e08f91d-43c4-4f45-be9e-ec980b678443~srvts=1767075395803"}',
          objectValue: "1053775",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "1053775",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "628530",
          name: "Sree Sai Hyderabadi Biryani",
          city: "10",
          slugs: {
            restaurant: "sree-sai-hyderabadi-biryani-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "696c7fe632cde3d3239955437a4e2adc",
          address:
            "Shop no 133,Block-B, Pramukh Masthana,beside Sorath kathiyawadi restaurant,near Pizza hut, Reliance cross road,opp to NID,Gandhinagar, Gujarat",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "70000",
          costForTwoMessage: "₹700 FOR TWO",
          cuisines: ["Indian", "North Indian", "Biryani"],
          avgRating: 4.4,
          feeDetails: {},
          parentId: "375477",
          avgRatingString: "4.4",
          totalRatingsString: "892",
          sla: {
            deliveryTime: 40,
            minDeliveryTime: 35,
            maxDeliveryTime: 40,
            lastMileTravel: 7,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "35-40 MINS",
            lastMileTravelString: "7.0 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹49",
            logoCtx: {
              text: "BENEFITS",
            },
            footerText: "3 DEALS LEFT",
            secondaryHeaderType: "SECONDARY_HEADER_TYPE_USAGE_LIMIT_OFFER",
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.0",
              ratingCount: "175",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "628530",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "628530",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "801258",
          name: "Makhani Darbar",
          city: "10",
          slugs: {
            restaurant: "makhani-darbar-gandhinagar-rk-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/8/75ade802-2d6f-4f7e-86f4-b5327d5dddad_7f83e990-cc9d-4366-9f0f-6298d413dec2.jpeg",
          address:
            "SHOP NO.2,3,4,5,6,7, CAPITAL ICON- 2, NEAR ASHSKA HOSPITAL SARGASAN GANDHINAGAR GUJRAT, Gandhinagar , Gujarat- 382421",
          locality: "Gandhinagar RK",
          areaName: "Near Aashka Multispeciality Hospital",
          costForTwo: "20000",
          costForTwoMessage: "₹200 FOR TWO",
          cuisines: [
            "Biryani",
            "North Indian",
            "Kebabs",
            "Mughlai",
            "Beverages",
            "Desserts",
          ],
          avgRating: 4,
          feeDetails: {},
          parentId: "478595",
          avgRatingString: "4.0",
          totalRatingsString: "206",
          promoted: true,
          adTrackingId:
            "cid=d35dcbee-ae57-4c39-9703-00cb237e239d~p=8~adgrpid=d35dcbee-ae57-4c39-9703-00cb237e239d#ag9~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=801258~plpr=SEARCH#RESTAURANT~st=biryani~eid=390ab4f8-3bd5-499a-8378-ac9dbec14061~srvts=1767075395803",
          sla: {
            deliveryTime: 30,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 8.5,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "8.5 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹149",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_4",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          campaignId: "d35dcbee-ae57-4c39-9703-00cb237e239d",
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani","adTrackingId":"cid=d35dcbee-ae57-4c39-9703-00cb237e239d~p=8~adgrpid=d35dcbee-ae57-4c39-9703-00cb237e239d#ag9~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=801258~plpr=SEARCH#RESTAURANT~st=biryani~eid=390ab4f8-3bd5-499a-8378-ac9dbec14061~srvts=1767075395803"}',
          objectValue: "801258",
          impressionObjectName: "impression-restaurant-ad",
          clickObjectName: "click-restaurant-ad",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "801258",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "960834",
          name: "Eat Punjab",
          city: "10",
          slugs: {
            restaurant: "eat-punjab-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2024/9/26/39968a51-9b6c-4287-9266-a868454c1014_b25445e7-50ab-47a7-ae1a-a296dda60db6.jpeg",
          address: "Shop No : 103 & 104 , Floor : 1st , Radhe Infinity , ",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "28000",
          costForTwoMessage: "₹280 FOR TWO",
          cuisines: ["Chinese", "Punjabi", "Mughlai", "Tandoor"],
          avgRating: 4.6,
          feeDetails: {},
          parentId: "76067",
          avgRatingString: "4.6",
          totalRatingsString: "2.1K+",
          sla: {
            deliveryTime: 27,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 6.4,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "6.4 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "Rxawards/_CATEGORY-Biryani.png",
                description: "Delivery!",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "60% OFF",
            subHeader: "UPTO ₹120",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "960834",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "960834",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "45050",
          name: "Purnima",
          city: "10",
          slugs: {
            restaurant: "hotel-purnima-sector-16-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/8/25/8cde6551-c6e2-4aaa-af9e-99838e08eb9e_da3e47ec-d85c-4d57-a804-c9ad471f787f.JPG",
          address: "1/2, Gh 4, Sector 16, Gandhinagar, Ahmedabad",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "25000",
          costForTwoMessage: "₹250 FOR TWO",
          cuisines: ["South Indian", "Chinese"],
          avgRating: 4.6,
          feeDetails: {},
          parentId: "560031",
          avgRatingString: "4.6",
          totalRatingsString: "6.1K+",
          sla: {
            deliveryTime: 20,
            minDeliveryTime: 20,
            maxDeliveryTime: 25,
            lastMileTravel: 2.3,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "20-25 MINS",
            lastMileTravelString: "2.3 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "android/static-assets/icons/big_rx.png",
                description: "bolt!",
              },
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "10% OFF",
            discountTag: "FLAT DEAL",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.8",
              ratingCount: "449",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "45050",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "45050",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "472898",
          name: "Tgv The Grand Vinayak",
          city: "10",
          slugs: {
            restaurant: "tgv-the-grand-vinayak-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "340eefa8d1bebc2d8f713a30acd6a4a1",
          address:
            "810/01,MAHARASTRA SEVA SAMAJ BHAVAN,SECTOR-21,GANDHINAGAR.,-382021",
          locality: "Sector21",
          areaName: "Gandhinagar",
          costForTwo: "30000",
          costForTwoMessage: "₹300 FOR TWO",
          cuisines: ["Chinese", "Fast Food", "Biryani"],
          avgRating: 4.5,
          feeDetails: {},
          parentId: "284370",
          avgRatingString: "4.5",
          totalRatingsString: "876",
          sla: {
            deliveryTime: 25,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 0.6,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "0.6 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹109",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "472898",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "472898",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "405253",
          name: "Mirch Masala",
          city: "10",
          slugs: {
            restaurant: "mirch-masala-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2024/3/20/1ef072d7-67fc-4db1-a0e3-4d9fb6f726a1_f2805e52-bdcd-4f27-93f5-4c9a91d506b0.jpg",
          address:
            "Mirch Masala FF 104, Supermall -2, Gandhinagar, Gandhinagar Municipal Corporation, Gujarat-382007",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "70000",
          costForTwoMessage: "₹700 FOR TWO",
          cuisines: ["Tandoor", "Thalis", "Street Food", "Desserts"],
          avgRating: 4.6,
          feeDetails: {},
          parentId: "136724",
          avgRatingString: "4.6",
          totalRatingsString: "1.2K+",
          sla: {
            deliveryTime: 49,
            minDeliveryTime: 45,
            maxDeliveryTime: 50,
            lastMileTravel: 6.2,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "45-50 MINS",
            lastMileTravelString: "6.2 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "newg.png",
                description: "Gourmet",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "₹200 OFF",
            subHeader: "ABOVE ₹899",
            discountTag: "FLAT DEAL",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.1",
              ratingCount: "634",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "405253",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "405253",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "773478",
          name: "Taco Bell",
          city: "10",
          slugs: {
            restaurant: "taco-bell-pramukh-orbit-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "63d248c2b043b07071326aefc4c451e7",
          address:
            "Shop No.19, Ground Floor, Pramukh Anand Orbit Mall, B/S Pramukh Mastana, Reliance Cross Road, Kudasan, Gandhinagar Municipal Corporation,  Gandhinagar, Gujarat - 382421",
          locality: "Pramukh Orbit",
          areaName: "Gandhinagar",
          costForTwo: "30000",
          costForTwoMessage: "₹300 FOR TWO",
          cuisines: ["Mexican", "Fast Food", "Snacks"],
          avgRating: 4.5,
          feeDetails: {},
          parentId: "1557",
          avgRatingString: "4.5",
          totalRatingsString: "2.7K+",
          sla: {
            deliveryTime: 24,
            minDeliveryTime: 20,
            maxDeliveryTime: 25,
            lastMileTravel: 7.3,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "20-25 MINS",
            lastMileTravelString: "7.3 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹58",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "773478",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            qrEnabled: "false",
            restaurant_id: "773478",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "298361",
          name: "Legends of Punjab By Pepperazi",
          city: "10",
          slugs: {
            restaurant: "legends-of-punjab-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/7/31/6b6d28ef-ce28-4223-86a9-a5a2c05c34da_8cc9eb5c-6287-47d0-ba47-00a98a5bc836.jpeg",
          address:
            "SHOP NO-148,149,150,PRAMUKH MASTANA COMMERCIAL COMPLEX,Nr.RELIANCE CHAR RASTA,KUDASAN,GANDHINAGAR., District - Gandhinagar, STATE - Gujarat",
          locality: "Gandhinagar",
          areaName: "Kudasan",
          costForTwo: "25000",
          costForTwoMessage: "₹250 FOR TWO",
          cuisines: ["Punjabi"],
          avgRating: 4.2,
          feeDetails: {},
          parentId: "124736",
          avgRatingString: "4.2",
          totalRatingsString: "1.2K+",
          sla: {
            deliveryTime: 30,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 6.8,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "6.8 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            nextCloseMessage: "Closes soon",
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          sld: true,
          aggregatedDiscountInfoV3: {
            header: "60% OFF",
            subHeader: "UPTO ₹180",
            discountTag: "SAVE BIG",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "298361",
          impressionObjectName: "impression-restaurant-sld",
          clickObjectName: "click-restaurant-sld",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            qrEnabled: "false",
            restaurant_id: "298361",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "true",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "142229",
          name: "Vishvakarma",
          city: "10",
          slugs: {
            restaurant: "vishvakarma-fast-food-sector-16-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2024/7/11/5549c941-bec3-4a9d-b9b3-c41457612416_4321afbd-6fbe-47e0-bc32-6c39ff21dbf2.jpg",
          address: "Stall No 69,Food Court,Nr G-5 Sector 16 Gandhinagar",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "30000",
          costForTwoMessage: "₹300 FOR TWO",
          cuisines: ["South Indian", "Punjabi", "Chinese", "Fast Food"],
          avgRating: 3.9,
          feeDetails: {},
          parentId: "558065",
          avgRatingString: "3.9",
          totalRatingsString: "4.4K+",
          sla: {
            deliveryTime: 32,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 1.9,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "1.9 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {
            imageBadges: [
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹9",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_4",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "3.3",
              ratingCount: "87",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "142229",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "142229",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "126665",
          name: "Sardar Foods",
          city: "10",
          slugs: {
            restaurant: "sardar-foods-infocity-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2024/6/26/1b022667-249a-4188-9a20-3e668026f98c_f75294b9-8c24-4dad-990b-680958b5671a.jpeg",
          address: "Shop 24, Super Mall 2, Gh 0 Circle, Infocity, Gandhinagar",
          locality: "Super Mall 2",
          areaName: "Infocity",
          costForTwo: "50000",
          costForTwoMessage: "₹500 FOR TWO",
          cuisines: [
            "Rolls & Wraps",
            "Tandoor",
            "Seafood",
            "Healthy Food",
            "Chinese",
          ],
          avgRating: 4.4,
          feeDetails: {},
          parentId: "21769",
          avgRatingString: "4.4",
          totalRatingsString: "6.8K+",
          sla: {
            deliveryTime: 35,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 5.8,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "5.8 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹139",
            logoCtx: {
              text: "BENEFITS",
            },
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "126665",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "126665",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "998027",
          name: "The Grand Capital",
          city: "10",
          slugs: {
            restaurant: "the-grand-capital-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId:
            "FOOD_CATALOG/IMAGES/CMS/2025/8/18/8e120874-caa5-40b4-b7b0-d755daadb5ec_a21cf057-fee7-48e8-ba54-7012bee9ac67.JPG",
          address: "Shop No : 286 , Floor : 1 , SECTOR-16 , ",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "50000",
          costForTwoMessage: "₹500 FOR TWO",
          cuisines: ["Indian"],
          avgRating: 3.3,
          feeDetails: {},
          parentId: "581937",
          avgRatingString: "3.3",
          totalRatingsString: "12",
          sla: {
            deliveryTime: 27,
            minDeliveryTime: 25,
            maxDeliveryTime: 30,
            lastMileTravel: 2.3,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "25-30 MINS",
            lastMileTravelString: "2.3 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          badges: {},
          aggregatedDiscountInfoV3: {
            header: "ITEMS",
            subHeader: "AT ₹79",
            logoCtx: {
              text: "BENEFITS",
            },
            footerText: "3 DEALS LEFT",
            secondaryHeaderType: "SECONDARY_HEADER_TYPE_USAGE_LIMIT_OFFER",
          },
          ratingSlab: "RATING_SLAB_4",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "998027",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            restaurant_id: "998027",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "971934",
          name: "Jassi De Parathe",
          city: "10",
          slugs: {
            restaurant: "jassi-de-parathe-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "r1tnaimysua952eiznki",
          address:
            "Shop No : E- 22,23 & 24 , Floor : Gf, Radhe Infinity ,Gandhinagar,Ahmedabad",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "35000",
          costForTwoMessage: "₹350 FOR TWO",
          cuisines: ["Punjabi"],
          avgRating: 4.7,
          feeDetails: {},
          parentId: "109840",
          avgRatingString: "4.7",
          totalRatingsString: "1.5K+",
          sla: {
            deliveryTime: 34,
            minDeliveryTime: 30,
            maxDeliveryTime: 35,
            lastMileTravel: 6.4,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "30-35 MINS",
            lastMileTravelString: "6.4 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          aggregatedDiscountInfo: {
            visible: true,
          },
          badges: {
            imageBadges: [
              {
                imageId: "Rxawards/_CATEGORY-North%20Indian.png",
                description: "Delivery!",
              },
              {
                imageId: "v1695133679/badges/Pure_Veg111.png",
                description: "pureveg",
              },
            ],
          },
          aggregatedDiscountInfoV2: {
            visible: true,
          },
          ratingSlab: "RATING_SLAB_5",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "4.5",
              ratingCount: "1.0K+",
            },
            source: "GOOGLE",
            sourceIconImageId: "v1704440323/google_ratings/rating_google_tag",
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "971934",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
            qrEnabled: "false",
            restaurant_id: "971934",
            query: "Biryani",
          },
        },
      },
    },
  },
  {
    card: {
      card: {
        "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
        info: {
          id: "1107285",
          name: "Honest restaurant",
          city: "10",
          slugs: {
            restaurant: "honest-restaurant-gandhinagar-gandhinagar",
            city: "ahmedabad",
          },
          cloudinaryImageId: "370fbaedc1b7790e5d177cae7d1b7457",
          address:
            "Shop No : Shop no. 11, , Floor :  , Samved dreams, behind swagat holiday mall , Swagat Holiday Mall Road Sargasan, Gandhinagar, Gujarat, India 382421",
          locality: "Gandhinagar",
          areaName: "Gandhinagar",
          costForTwo: "69900",
          costForTwoMessage: "₹699 FOR TWO",
          cuisines: [
            "Punjabi",
            "South Indian",
            "Pan-Asian",
            "Chaat",
            "Beverages",
            "North Indian",
          ],
          avgRating: 4,
          feeDetails: {},
          parentId: "96809",
          avgRatingString: "4.0",
          totalRatingsString: "57",
          sla: {
            deliveryTime: 35,
            minDeliveryTime: 35,
            maxDeliveryTime: 40,
            lastMileTravel: 9.4,
            serviceability: "SERVICEABLE",
            rainMode: "RAIN_MODE_NONE",
            slaString: "35-40 MINS",
            lastMileTravelString: "9.4 km",
            iconType: "ICON_TYPE_EMPTY",
          },
          availability: {
            opened: true,
            restaurantClosedMeta: {},
          },
          aggregatedDiscountInfo: {
            visible: true,
          },
          badges: {},
          aggregatedDiscountInfoV2: {
            visible: true,
          },
          ratingSlab: "RATING_SLAB_4",
          orderabilityCommunication: {
            title: {},
            subTitle: {},
            message: {},
            customIcon: {},
            commsStyling: {},
          },
          cartOrderabilityNudgeBanner: {
            parameters: {},
            presentation: {},
          },
          externalRatings: {
            aggregatedRating: {
              rating: "--",
            },
          },
          ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
          featuredSectionInfo: {
            sectionTitle: "More",
          },
          showEoOffer: true,
        },
        analytics: {
          screenName: "explore",
          context:
            '{"tid":"undefined","grid":"b5064e4e-e875-4ce4-aafb-177818090fa4","queryUniqueId":"dabc89fb-a1e7-648e-4586-4f6008a22451","query":"Biryani"}',
          objectValue: "1107285",
          impressionObjectName: "impression-restaurant",
          clickObjectName: "click-restaurant",
        },
        ctaWithParams: {
          link: "swiggy://menu",
          type: "DEEPLINK",
          params: {
            qrEnabled: "false",
            restaurant_id: "1107285",
            query: "Biryani",
            sourceSessionId: "oub13276-4189-4c5e-8be3-0a3e1efe645f",
            source: "SEARCH",
            isSld: "false",
            sourceRequestId: "69536e432f6543babd162b8fb1b9b60a",
          },
        },
      },
    },
  },
];

const Body = () => {
  return (
    <div id="body">
      <div className="search">Search</div>
      <div className="res-container">
        {resultList.map((restaurant) => (
          <RestaurantCard
            key={restaurant.card.card.info.id}
            resData={restaurant}
          />
        ))}
      </div>
    </div>
  );
};
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
