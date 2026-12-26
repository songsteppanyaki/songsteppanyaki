"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Dispatch,
  FormEvent,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";

type PricedItem = {
  name: string;
  price: number;
};

type GuestCategory = {
  name: string;
  description: string;
  price: number;
};

const MINIMUM_BOOKING_CHARGE = 600;
const MINIMUM_GUEST_SLOTS = 10;
const PROTEINS_PER_GUEST_SLOT = 2;

const BUSINESS_ADDRESS =
  "9083 Arcadia Ave, San Gabriel, CA 91775";
const FREE_TRAVEL_MILES = 20;
const TRAVEL_PRICE_PER_EXTRA_MILE = 2;

const guestCategories: GuestCategory[] = [
  {
    name: "Adults",
    description: "Ages 14 and up",
    price: 60,
  },
  {
    name: "Children",
    description: "Ages 5–13",
    price: 30,
  },
  {
    name: "Children Under 5",
    description: "Ages 4 and under",
    price: 0,
  },
];

const proteins = [
  "New York Strip Steak",
  "Chicken",
  "Shrimp",
  "Tuna",
  "Tofu",
];
const buffetProteinOptions = [
  "New York Strip Steak",
  "Chicken",
  "Shrimp",
  "Salmon",
  "Scallops",
];
const addOns: PricedItem[] = [
  {
    name: "Extra Chicken",
    price: 6,
  },
  {
  name: "Filet Mignon Upgrade",
  price: 10,
},
 {
  name: "Extra New York Strip Steak",
  price: 8,
},
{
  name: "Lamb Chops",
  price: 18,
},
  {
    name: "Extra Shrimp",
    price: 8,
  },
  {
    name: "Lobster Tail",
    price:30,
  },
  {
    name: "Extra Filet Mignon",
    price:15,
  },
  {
    name: "Calamari Steak",
    price:15,
  },

  {
    name: "Edamame",
    price:6,
  },
  {
    name: "Extra Fried Rice",
    price:4,
  },
  {
    name: "Extra Vegetables",
    price: 4,
  },
  {
    name: "Scallops",
    price:15,
  },
  {
    name: "Salmon",
    price:15,
  },
  {
    name: "Extra Salad",
    price: 3,
  },
  {
    name: "Gyoza",
    price: 15,
  },
  {
    name: "Noodles",
    price: 5,
  },
  {
    name: "Sushi",
    price: 15,
  },
 {
  name: "Extra Tofu",
  price: 8,
},
{
  name: "Wagyu Upgrade",
  price: 129
},
{
  name: "Extra Tuna",
  price:15,
},
{
  name: "Full Halal package Upgrade",
  price: 259,
},
{
  name: "Full Kosher package Upgrade",
  price: 199,
},
];

const proteinToAddOn: Record<string, string> = {
  Chicken: "Extra Chicken",
  "New York Strip Steak": "Extra New York Strip Steak",
  Shrimp: "Extra Shrimp",
  Tuna: "Extra Tuna",
  Tofu: "Extra Tofu",
  Salmon: "Salmon",
  Scallops: "Scallops",
};

const allergies = [
  "No Allergies",
  "Shellfish",
  "Fish",
  "Peanuts",
  "Tree Nuts",
  "Eggs",
  "Dairy / Milk",
  "Soy",
  "Wheat",
  "Gluten",
  "Sesame",
  "Garlic",
  "Onion",
  "Mushrooms",
  "Other",
];

const dietaryPreferences = [
  "None",
  "Vegetarian",
  "Vegan",
  "Halal",
  "Kosher",
  "Gluten-Free",
  "Low Carb",
];

export default function BookingPage() {
  const router = useRouter();
    const [serviceType, setServiceType] = useState<
    "traditional" | "buffet"
  >("traditional");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("service") === "buffet") {
      setServiceType("buffet");
    }
  }, []);
  const [guestQuantities, setGuestQuantities] = useState<
    Record<string, number>
  >({});

  const [proteinQuantities, setProteinQuantities] = useState<
    Record<string, number>
  >({});
  const [selectedBuffetProteins, setSelectedBuffetProteins] =
  useState<string[]>([]);

  const [addOnQuantities, setAddOnQuantities] = useState<
    Record<string, number>
  >({});

  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [tablesAndChairsSelected, setTablesAndChairsSelected] = useState(false);
  const [tableSetupSelected, setTableSetupSelected] = useState(false);

  const [eventAddress, setEventAddress] = useState("");
  const [eventCity, setEventCity] = useState("");
  const [eventZipCode, setEventZipCode] = useState("");

  const [distanceMiles, setDistanceMiles] = useState(0);
  const [extraMiles, setExtraMiles] = useState(0);
  const [travelFee, setTravelFee] = useState(0);
  const [distanceLoading, setDistanceLoading] = useState(false);
  const [distanceCalculated, setDistanceCalculated] = useState(false);
  const [distanceError, setDistanceError] = useState("");
  const [salesTaxRate, setSalesTaxRate] = useState<number | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [mediaConsent, setMediaConsent] = useState(false);
  const [discount, setDiscount] = useState(0);

  const totalGuests = useMemo(() => {
    return guestCategories.reduce((total, category) => {
      return total + (guestQuantities[category.name] || 0);
    }, 0);
  }, [guestQuantities]);

 const calculatedGuestTotal = useMemo(() => {
  return guestCategories.reduce((total, category) => {
    const quantity = guestQuantities[category.name] || 0;

    let price = category.price;

    if (serviceType === "buffet") {
      price = category.name === "Children Under 5" ? 0 : 35;
    }

    return total + quantity * price;
  }, 0);
}, [guestQuantities, serviceType]);

  const chargedGuestTotal = Math.max(
    calculatedGuestTotal,
    MINIMUM_BOOKING_CHARGE,
  );

  const minimumChargeAdjustment = Math.max(
    0,
    MINIMUM_BOOKING_CHARGE - calculatedGuestTotal,
  );

  /*
   * 不足 10 人的空缺名额。
   *
   * 例如：
   * 实际 5 人
   * 10 - 5 = 5 个空缺名额
   */
  const complimentaryGuestSlots = Math.max(
    0,
    MINIMUM_GUEST_SLOTS - totalGuests,
  );

  /*
   * 每个实际客人正常包含 2 份蛋白质。
   * 每个空缺名额也额外赠送 2 份蛋白质。
   *
   * 实际 5 人：
   * 正常蛋白质：5 × 2 = 10
   * 赠送蛋白质：5 × 2 = 10
   * 总共可选：20
   */
  const adultProteinAllowance =
    (guestQuantities["Adults"] || 0) * 2;

  const childProteinAllowance =
    (guestQuantities["Children"] || 0) * 1;

  const underFiveProteinAllowance =
    (guestQuantities["Children Under 5"] || 0) * 0;

  const regularProteinAllowance =
    adultProteinAllowance +
    childProteinAllowance +
    underFiveProteinAllowance;

  const complimentaryProteinAllowance =
    complimentaryGuestSlots * PROTEINS_PER_GUEST_SLOT;

const totalIncludedProteinAllowance = Math.max(
  regularProteinAllowance + complimentaryProteinAllowance,
  MINIMUM_GUEST_SLOTS * PROTEINS_PER_GUEST_SLOT
);

  const totalProteinSelections = useMemo(() => {
    return proteins.reduce((total, protein) => {
      return total + (proteinQuantities[protein] || 0);
    }, 0);
  }, [proteinQuantities]);

  const remainingProteinAllowance = Math.max(
    0,
    totalIncludedProteinAllowance - totalProteinSelections,
  );
const buffetPaidProteins = selectedBuffetProteins.slice(2);

const buffetProteinAddOnsTotal = buffetPaidProteins.reduce(
  (total, protein) => {
    const addOnName = proteinToAddOn[protein];

    const addOnItem = addOns.find(
      (item) => item.name === addOnName
    );

    return total + (addOnItem?.price || 0) * totalGuests;
  },
  0
);
 const addOnsTotal = useMemo(() => {
  return (
    addOns.reduce((total, item) => {
      const quantity = addOnQuantities[item.name] || 0;

      const guestMultiplier =
        serviceType === "buffet" ? totalGuests : 1;

      return total + quantity * item.price * guestMultiplier;
    }, 0) +
    (serviceType === "buffet" ? buffetProteinAddOnsTotal : 0)
  );
}, [
  addOnQuantities,
  serviceType,
  totalGuests,
  buffetProteinAddOnsTotal,
]);
  const setupPricePerPerson =
    (tablesAndChairsSelected ? 10 : 0) +
    (tableSetupSelected ? 10 : 0);

  const setupFee = totalGuests * setupPricePerPerson;

  const setupOptionLabel =
    tablesAndChairsSelected && tableSetupSelected
      ? "Tables & Chairs + Tableware, Flowers & Table Lighting"
      : tablesAndChairsSelected
        ? "Tables & Chairs"
        : tableSetupSelected
          ? "Tableware, Flowers & Table Lighting"
          : "No Event Setup";

  const subtotal =
  chargedGuestTotal + addOnsTotal + travelFee + setupFee;

const salesTax =
    salesTaxRate === null ? 0 : subtotal * salesTaxRate;

  const estimatedTotal = subtotal + salesTax - discount;

  const completeEventAddress = [
    eventAddress.trim(),
    eventCity.trim(),
    "CA",
    eventZipCode.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  useEffect(() => {
    const addressIsComplete =
      eventAddress.trim().length >= 5 &&
      eventCity.trim().length >= 2 &&
      eventZipCode.trim().length >= 5;

    if (!addressIsComplete) {
      setDistanceMiles(0);
      setExtraMiles(0);
      setTravelFee(0);
      setDistanceLoading(false);
      setDistanceCalculated(false);
      setDistanceError("");
      setSalesTaxRate(null);
      return;
    }

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      try {
        setDistanceLoading(true);
        setDistanceCalculated(false);
        setDistanceError("");

        const response = await fetch("/api/distance", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            destinationAddress: completeEventAddress,
            address: eventAddress.trim(),
            city: eventCity.trim(),
            zip: eventZipCode.trim(),
          }),
          signal: controller.signal,
        });

        const responseText = await response.text();

        let data: {
          distanceMiles?: number;
          extraMiles?: number;
          travelFee?: number;
          salesTaxRate?: number;
          taxJurisdiction?: string;
          error?: string;
        };

        try {
          data = JSON.parse(responseText);
        } catch {
          throw new Error(
            "Distance service returned an invalid response. Check app/api/distance/route.ts.",
          );
        }

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Unable to calculate the travel distance.",
          );
        }

        setDistanceMiles(Number(data.distanceMiles || 0));
        setExtraMiles(Number(data.extraMiles || 0));
        setTravelFee(Number(data.travelFee || 0));
        setSalesTaxRate(
          typeof data.salesTaxRate === "number"
            ? data.salesTaxRate
            : null,
        );
        setDistanceCalculated(true);
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        setDistanceMiles(0);
        setExtraMiles(0);
        setTravelFee(0);
        setDistanceCalculated(false);
        setSalesTaxRate(null);
        setDistanceError(
          error instanceof Error
            ? error.message
            : "Unable to calculate the travel distance.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setDistanceLoading(false);
        }
      }
    }, 1200);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    eventAddress,
    eventCity,
    eventZipCode,
    completeEventAddress,
  ]);

  function updateQuantity(
    setter: Dispatch<SetStateAction<Record<string, number>>>,
    name: string,
    quantity: number,
  ) {
    const safeQuantity = Math.max(
      0,
      Math.min(
        100,
        Number.isNaN(quantity)
          ? 0
          : Math.round(quantity * 2) / 2,
      ),
    );

    setter((current) => ({
      ...current,
      [name]: safeQuantity,
    }));
  }

  function decreaseQuantity(
    values: Record<string, number>,
    setter: Dispatch<SetStateAction<Record<string, number>>>,
    name: string,
  ) {
    const currentQuantity = values[name] || 0;

    updateQuantity(setter, name, currentQuantity - 1);
  }

  function increaseQuantity(
    values: Record<string, number>,
    setter: Dispatch<SetStateAction<Record<string, number>>>,
    name: string,
  ) {
    const currentQuantity = values[name] || 0;

    updateQuantity(setter, name, currentQuantity + 1);
  }

  function decreaseGuestQuantity(name: string) {
    const currentQuantity = guestQuantities[name] || 0;

    setGuestQuantities((current) => ({
      ...current,
      [name]: Math.max(0, currentQuantity - 1),
    }));
  }

  function increaseGuestQuantity(name: string) {
    const currentQuantity = guestQuantities[name] || 0;

    setGuestQuantities((current) => ({
      ...current,
      [name]: Math.min(100, currentQuantity + 1),
    }));
  }

  function setGuestQuantity(name: string, quantity: number) {
    const safeQuantity = Math.max(
      0,
      Math.min(
        100,
        Number.isNaN(quantity) ? 0 : Math.floor(quantity),
      ),
    );

    setGuestQuantities((current) => ({
      ...current,
      [name]: safeQuantity,
    }));
  }

  function increaseProteinQuantity(protein: string) {
    const currentIncludedQuantity =
      proteinQuantities[protein] || 0;

    const availableIncludedPortions = Math.max(
      0,
      totalIncludedProteinAllowance - totalProteinSelections,
    );

    if (availableIncludedPortions > 0) {
      const includedIncrease = Math.min(
        1,
        availableIncludedPortions,
      );

      updateQuantity(
        setProteinQuantities,
        protein,
        currentIncludedQuantity + includedIncrease,
      );

      const paidIncrease = 1 - includedIncrease;

      if (paidIncrease > 0) {
        const addOnName = proteinToAddOn[protein];

        updateQuantity(
          setAddOnQuantities,
          addOnName,
          (addOnQuantities[addOnName] || 0) + paidIncrease,
        );
      }

      return;
    }

    const addOnName = proteinToAddOn[protein];

    updateQuantity(
      setAddOnQuantities,
      addOnName,
      (addOnQuantities[addOnName] || 0) + 1,
    );
  }

  function decreaseProteinQuantity(protein: string) {
    const addOnName = proteinToAddOn[protein];
    const paidQuantity = addOnQuantities[addOnName] || 0;

    if (paidQuantity > 0) {
      updateQuantity(
        setAddOnQuantities,
        addOnName,
        paidQuantity - 1,
      );
      return;
    }

    decreaseQuantity(
      proteinQuantities,
      setProteinQuantities,
      protein,
    );
  }

  function setProteinQuantity(
    protein: string,
    requestedQuantity: number,
  ) {
    const safeRequestedQuantity = Math.max(
      0,
      Math.min(
        100,
        Number.isNaN(requestedQuantity)
          ? 0
          : Math.round(requestedQuantity * 2) / 2,
      ),
    );

    const otherIncludedSelections =
      totalProteinSelections -
      (proteinQuantities[protein] || 0);

    const includedCapacityForProtein = Math.max(
      0,
      totalIncludedProteinAllowance -
        otherIncludedSelections,
    );

    const includedQuantity = Math.min(
      safeRequestedQuantity,
      includedCapacityForProtein,
    );

    const paidQuantity = Math.max(
      0,
      safeRequestedQuantity - includedQuantity,
    );

    updateQuantity(
      setProteinQuantities,
      protein,
      includedQuantity,
    );

    updateQuantity(
      setAddOnQuantities,
      proteinToAddOn[protein],
      paidQuantity,
    );
  }

  function handleAllergyChange(allergy: string, checked: boolean) {
    if (allergy === "No Allergies" && checked) {
      setSelectedAllergies(["No Allergies"]);
      return;
    }

    setSelectedAllergies((current) => {
      const withoutNoAllergies = current.filter(
        (item) => item !== "No Allergies",
      );

      if (checked) {
        return [...withoutNoAllergies, allergy];
      }

      return withoutNoAllergies.filter(
        (item) => item !== allergy,
      );
    });
  }

  
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (totalGuests === 0) {
    alert("Please enter the number of guests.");
    return;
  }
  if (
    serviceType === "buffet" &&
    selectedBuffetProteins.length < 2
  ) {
    alert(
      "Please select at least two protein options for your Buffet package."
    );
    return;
  }

  const formData = new FormData(event.currentTarget);

 
  const selectedGuests = guestCategories
    .filter(
      (category) =>
        (guestQuantities[category.name] || 0) > 0,
    )
    .map((category) => {
      const quantity =
        guestQuantities[category.name] || 0;

      // Buffet: $35 per guest, children under 5 are free.
      // Traditional: use the original category prices.
      const pricePerGuest =
        serviceType === "buffet"
          ? category.name === "Children Under 5"
            ? 0
            : 35
          : category.price;

      return {
        category: category.name,
        ageRange: category.description,
        quantity,
        pricePerGuest,
        subtotal: quantity * pricePerGuest,
      };
    });


  const selectedProteins = proteins
    .filter(
      (protein) =>
        (proteinQuantities[protein] || 0) > 0,
    )
    .map((protein) => ({
      name: protein,
      quantity: proteinQuantities[protein] || 0,
    }));

 const regularSelectedAddOns = addOns
  .filter(
    (item) =>
      (addOnQuantities[item.name] || 0) > 0,
  )
  .map((item) => {
    const quantity =
      addOnQuantities[item.name] || 0;

    const chargedQuantity =
      serviceType === "buffet"
        ? quantity * totalGuests
        : quantity;

    return {
      name: item.name,
      quantity: chargedQuantity,
      quantityPerGuest: quantity,
      guestCount: totalGuests,
      unitPrice: item.price,
      subtotal: chargedQuantity * item.price,
    };
  });

const buffetProteinAddOns =
  serviceType === "buffet"
    ? selectedBuffetProteins.slice(2).flatMap((protein) => {
        const addOnName = proteinToAddOn[protein];

        const item = addOns.find(
          (addOn) => addOn.name === addOnName,
        );

        if (!item) return [];

        return [
          {
            name: item.name,
            quantity: totalGuests,
            quantityPerGuest: 1,
            guestCount: totalGuests,
            unitPrice: item.price,
            subtotal: item.price * totalGuests,
          },
        ];
      })
    : [];

const selectedAddOns = [
  ...regularSelectedAddOns,
  ...buffetProteinAddOns,
];

  const bookingData = {
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),

    address: eventAddress,
    city: eventCity,
    zipCode: eventZipCode,
    completeEventAddress,

    distanceMiles,
    freeTravelMiles: FREE_TRAVEL_MILES,
    extraMiles,
    travelPricePerExtraMile:
      TRAVEL_PRICE_PER_EXTRA_MILE,
    travelFee,

    eventDate: formData.get("eventDate"),
    eventTime: formData.get("eventTime"),
    occasion: formData.get("occasion"),

    guests: selectedGuests,
    totalGuests,

    serviceType,
serviceName:
  serviceType === "buffet"
    ? "Buffet-Style Hibachi"
    : "Traditional Hibachi",

    calculatedGuestTotal,
    minimumBookingCharge: MINIMUM_BOOKING_CHARGE,
    minimumChargeAdjustment,
    chargedGuestTotal,

    minimumGuestSlots: MINIMUM_GUEST_SLOTS,
    complimentaryGuestSlots,

    proteins: selectedProteins,
    buffetProteins: selectedBuffetProteins.map((protein) => ({
  name: protein,
  included: selectedBuffetProteins.indexOf(protein) < 2,
})),
    regularProteinAllowance,
    complimentaryProteinAllowance,
    totalIncludedProteinAllowance,
    totalProteinSelections,
    remainingProteinAllowance,

    addOns: selectedAddOns,
    addOnsTotal,

    tablesAndChairsSelected,
    tableSetupSelected,
    setupOptionLabel,
    setupPricePerPerson,
    setupFee,

    allergies: formData.getAll("allergies"),
    otherAllergies: formData.get("otherAllergies"),
    dietaryPreferences: formData.getAll(
      "dietaryPreferences",
    ),
    specialRequests: formData.get("specialRequests"),
    mediaConsent,
    subtotal,
    salesTax,
    salesTaxRate,
    estimatedTotal,
  };
sessionStorage.setItem(
  "songTeppanyakiBooking",
  JSON.stringify(bookingData)
);
  console.log("Booking request:", bookingData);

router.push("/booking/payment");
}

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white md:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-widest text-yellow-400"
          >
            SONG
          </Link>

          <Link
            href="/"
            className="text-sm text-gray-300 transition hover:text-yellow-400"
          >
            Back to Home
          </Link>
        </div>

        {/* Page Title */}
        <div className="mb-12 text-center">
          <p className="text-sm tracking-[0.35em] text-yellow-400">
            PRIVATE HIBACHI EXPERIENCE
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Book Your Event
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
          Name, phone number, event date, event address and guest count are required. Other details can be confirmed later.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl md:p-10"
        >
          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-bold text-yellow-400">
              Contact Information
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <FormInput
                label="Full Name *"
                name="fullName"
                type="text"
                placeholder="Your full name"
                required
              />

              <FormInput
                label="Phone Number *"
                name="phone"
                type="tel"
                placeholder="Your phone number"
                required
              />

              <FormInput
                label="Email Address (Optional)"
                name="email"
                type="email"
                placeholder="you@example.com"
              />

              <FormInput
                label="Event Address *"
                name="address"
                type="text"
                placeholder="Street address"
                value={eventAddress}
                onChange={setEventAddress}
                required
              />

              <FormInput
                label="City *"
                name="city"
                type="text"
                placeholder="City"
                value={eventCity}
                onChange={setEventCity}
                required
              />

              <FormInput
                label="ZIP Code *"
                name="zipCode"
                type="text"
                placeholder="ZIP code"
                value={eventZipCode}
                onChange={setEventZipCode}
                required
              />
            </div>

            <div className="mt-6 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5">
              <p className="font-bold text-yellow-400">
                Travel Fee
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-300">
                Free travel within {FREE_TRAVEL_MILES} miles of{" "}
                {BUSINESS_ADDRESS}. Each additional mile is $
                {TRAVEL_PRICE_PER_EXTRA_MILE}. The estimate updates automatically when the full address is entered, but you may submit while it is still calculating.
              </p>

              {distanceLoading && (
                <p className="mt-4 text-sm font-semibold text-white">
                  Calculating driving distance and travel fee...
                </p>
              )}

              {distanceError && (
                <p className="mt-4 text-sm font-semibold text-red-300">
                  {distanceError}
                </p>
              )}

              {distanceCalculated && !distanceLoading && (
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <SummaryBox
                    label="Driving Distance"
                    value={`${distanceMiles.toFixed(1)} mi`}
                  />

                  <SummaryBox
                    label="Chargeable Distance"
                    value={`${extraMiles} mi`}
                  />

                  <SummaryBox
                    label="Travel Fee"
                    value={`$${travelFee.toFixed(2)}`}
                    highlighted
                  />
                </div>
              )}
            </div>
          </section>

          {/* Event Details */}
          <section>
            <h2 className="text-2xl font-bold text-yellow-400">
              Event Details
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <FormInput
                label="Event Date *"
                name="eventDate"
                type="date"
                required
              />

              <FormInput
                label="Preferred Time (Optional)"
                name="eventTime"
                type="time"
              />

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-medium text-gray-200">
                  Occasion (Optional)
                </span>

                <select
                  name="occasion"
                  defaultValue=""
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-400"
                >
                  <option value="" disabled>
                    Select an occasion (optional)
                  </option>

                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Graduation</option>
                  <option>Wedding</option>
                  <option>Baby Shower</option>
                  <option>Corporate Event</option>
                  <option>Holiday Party</option>
                  <option>Family Gathering</option>
                  <option>Bachelor Party</option>
                  <option>Bachelorette Party</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
          </section>
{/* Service Type Selection */}
<div className="mb-8">
  <h2 className="mb-4 text-xl font-bold text-yellow-400">
    Choose Your Service
  </h2>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <button
      type="button"
      onClick={() => setServiceType("traditional")}
      className={`rounded-xl border-2 p-5 text-left transition ${
        serviceType === "traditional"
          ? "border-yellow-400 bg-yellow-400/10"
          : "border-white/20 hover:border-yellow-400"
      }`}
    >
      <h3 className="text-lg font-bold">Traditional Hibachi</h3>
      <p className="mt-2 text-sm text-gray-400">
        Adults $60/person · Children (5–13) $30/person
      </p>
      <p className="mt-2 text-sm text-gray-400">
        Includes two protein portions per adult.
      </p>
    </button>

    <button
      type="button"
      onClick={() => setServiceType("buffet")}
      className={`rounded-xl border-2 p-5 text-left transition ${
        serviceType === "buffet"
          ? "border-yellow-400 bg-yellow-400/10"
          : "border-white/20 hover:border-yellow-400"
      }`}
    >
      <h3 className="text-lg font-bold">Buffet-Style Hibachi</h3>
      <p className="mt-2 text-sm text-gray-400">
        Adults and Children (5–13): $35/person
      </p>
      <p className="mt-2 text-sm text-gray-400">
        Vegetables, two protein choices, one side order, and signature sauce.
      </p>
    </button>
  </div>
</div>
          {/* Guest Pricing */}
          <section>
            <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-yellow-400">
                  Number of Guests *
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Enter the number of guests in each age group.
                </p>

                <p className="mt-2 text-sm font-semibold text-yellow-400">
                 A $600 minimum event spend applies to every booking. Add-ons, travel fees, event setup, and sales tax are charged separately.
                </p>
                <p className="mt-2 text-sm font-semibold text-yellow-400">
 A $100 deposit is required to secure your booking once availability is confirmed.
The $100 deposit will be credited toward your total and applied to the remaining balance due at the end of your event.
We require a non-refundable minimum deposit of $100 or more to secure your event date. We allow a one-time reschedule within 12 months of your original reservation at no additional cost, please notify us at least 7 days before the event. If we must cancel your event, we will refund your deposit and any payments made in full.
</p>
              </div>

              <div className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Minimum Event Spend
                </p>

                <p className="mt-1 text-2xl font-bold text-yellow-400">
                  ${chargedGuestTotal.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {guestCategories.map((category) => {
                const quantity =
                  guestQuantities[category.name] || 0;

                const unitPrice =
  serviceType === "buffet"
    ? category.name === "Children Under 5" ? 0 : 35
    : category.price;

const subtotal = quantity * unitPrice;

                return (
                  <div
                    key={category.name}
                    className="grid gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 md:grid-cols-[1fr_auto_auto] md:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-white">
                        {category.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {category.description}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-yellow-400">
                       {(serviceType === "buffet"
  ? category.name === "Children Under 5" ? 0 : 35
  : category.price) === 0
  ? "Free"
  : `$${(
      serviceType === "buffet"
        ? category.name === "Children Under 5" ? 0 : 35
        : category.price
    ).toFixed(2)} per guest`}
                      </p>
                    </div>

                    <QuantityControl
                      name={category.name}
                      quantity={quantity}
                      onDecrease={() =>
                        decreaseGuestQuantity(category.name)
                      }
                      onIncrease={() =>
                        increaseGuestQuantity(category.name)
                      }
                      onChange={(value) =>
                        setGuestQuantity(category.name, value)
                      }
                    />

                    <div className="min-w-28 text-left md:text-right">
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        Subtotal
                      </p>

                      <p className="mt-1 text-lg font-bold text-white">
                        ${subtotal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <SummaryBox
                label="Total Guests"
                value={String(totalGuests)}
              />

              <SummaryBox
                label="Food Subtotal"
                value={`$${calculatedGuestTotal.toFixed(2)}`}
              />

              <SummaryBox
                label="Minimum Event Spend"
                value={`$${chargedGuestTotal.toFixed(2)}`}
                highlighted
              />
            </div>

            {minimumChargeAdjustment > 0 && (
              <div className="mt-4 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5">
                <p className="font-semibold text-yellow-400">
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Your Food Subtotal is below the $600 minimum, so the $600 minimum event spend applies.
                </p>
                <div className="mt-4 pt-4 border-t border-yellow-400/30">
  <p className="mt-1 text-gray-300">
    The remaining balance is due at the end of the service on the event date.
  </p>
</div>
              </div>
            )}
          </section>

          {/* Protein Quantities */}
          <section>
            <div className="border-b border-white/10 pb-5">
              <h2 className="text-2xl font-bold text-yellow-400">
                Protein Selection
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-400">
  {serviceType === "buffet"
    ? "Choose two protein options included with your Buffet package. Additional protein options are charged per guest."
    : "Choose from New York Strip Steak, Chicken, Shrimp, Tuna and Tofu. Each adult includes 2 protein portions. Children ages 5–13 include 1 protein portion. Children under 5 do not include a protein portion. Additional portions are charged as add-ons."}
</p>
            </div>

            {false && (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
              <ProteinSummaryCard
                label="Actual Guest Protein Portions"
                value={regularProteinAllowance}
                description={`Adults: ${adultProteinAllowance}, children: ${childProteinAllowance}, under 5: ${underFiveProteinAllowance}`}
              />

              <ProteinSummaryCard
                label="Complimentary Protein Portions"
                value={complimentaryProteinAllowance}
              description="Included with your minimum booking."
                highlighted
              />

              <ProteinSummaryCard
                label="Total Included Proteins"
                value={totalIncludedProteinAllowance}
                description="Included with your booking"
                highlighted
              />

              <ProteinSummaryCard
  label="Remaining Protein Choices"
  value={remainingProteinAllowance}
  description="Protein choices still available."
/>
            </div>
)}{serviceType === "traditional" &&
  totalGuests > 0 &&
  complimentaryGuestSlots > 0 && (
                <div className="mt-5 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5">
                  <p className="font-bold text-yellow-400">
                    Complimentary Protein Benefit
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-200">
                   Your booking includes additional protein portions to meet our $600 minimum booking requirement.
                  </p>
                </div>
              )}
              
            {serviceType === "traditional" && (
  <>
  <div className="mt-6 grid gap-4 md:grid-cols-2">
    {proteins.map((protein) => {
                const quantity =
                  proteinQuantities[protein] || 0;

                return (
                  <div
                    key={protein}
                    className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-white">
                        {protein}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Included protein quantity
                      </p>
                    </div>

                    <QuantityControl
                      name={protein}
                      quantity={quantity}
                      onDecrease={() =>
                        decreaseProteinQuantity(protein)
                      }
                      onIncrease={() =>
                        increaseProteinQuantity(protein)
                      }
                      onChange={(value) =>
                        setProteinQuantity(protein, value)
                      }
                    />
                  </div>
                );
              })}
            </div>

            <div
              className={`mt-6 rounded-2xl border p-5 ${
"border-yellow-400/30 bg-yellow-400/10"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Protein Selection Summary
                  </p>

                  <p
                    className="mt-1 text-sm text-gray-300"
                  >
                    {remainingProteinAllowance > 0
                      ? `${remainingProteinAllowance} included protein portions remaining.`
                      : "Included protein allowance is full. Additional selections automatically appear in Add-ons and are added to the total price."}
                  </p>
                </div>

            <div className="text-left sm:text-right">
  <p className="text-sm text-gray-400">
    Selected / Included
  </p>

  <p className="text-2xl font-bold text-yellow-400">
    {totalProteinSelections} /{" "}
    {totalIncludedProteinAllowance}
  </p>
</div>
</div>
</div>
</>
)}

</section>
{/* Buffet Protein Selection */}
{serviceType === "buffet" && (
  <section>
    <h2 className="text-2xl font-bold text-yellow-400">
      Buffet Protein Selection
    </h2>
    <p className="mt-3 text-sm text-gray-400">
  Choose two protein options included in your package.
  Additional protein options are charged per guest.
</p>

<div className="mt-6 grid gap-4 md:grid-cols-2">
  {buffetProteinOptions.map((protein) => (
    <label
      key={protein}
      className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4"
    >
      <input
        type="checkbox"
        checked={selectedBuffetProteins.includes(protein)}
        onChange={(event) => {
          setSelectedBuffetProteins((current) =>
            event.target.checked
              ? [...current, protein]
              : current.filter((item) => item !== protein)
          );
        }}
        className="h-5 w-5 accent-yellow-400"
      />
<div className="flex flex-1 items-center justify-between gap-3">
  <span className="font-semibold text-white">
    {protein}
  </span>

  <span
    className={`text-sm font-semibold ${
      selectedBuffetProteins.indexOf(protein) < 2 &&
      selectedBuffetProteins.includes(protein)
        ? "text-green-400"
        : "text-yellow-400"
    }`}
  >
    {selectedBuffetProteins.indexOf(protein) < 2 &&
    selectedBuffetProteins.includes(protein)
      ? "Included"
      : selectedBuffetProteins.includes(protein)
        ? "Paid Add-on"
        : "Select"}
  </span>
</div>
    </label>
  ))}
</div>
  </section>
)}
{/* Add-ons */}
<section>
  <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
    <div>
      <h2 className="text-2xl font-bold text-yellow-400">
        Add-ons
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Add-ons are charged separately from the $600 minimum event spend.
      </p>
    </div>

    <div className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-5 py-3">
      <p className="text-xs uppercase tracking-widest text-gray-400">
        Add-ons Total
      </p>

      <p className="mt-1 text-2xl font-bold text-yellow-400">
        ${addOnsTotal.toFixed(2)}
      </p>
    </div>
  </div>

  <details className="group mt-6">
  <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold text-white">
    <span>Choose add-ons</span>
    <span className="text-yellow-400 group-open:hidden">Show</span>
    <span className="hidden text-yellow-400 group-open:inline">Hide</span>
  </summary>

  <div className="mt-4 space-y-4">
              {addOns.map((item) => {
                const quantity =
                  addOnQuantities[item.name] || 0;

                const guestMultiplier =
  serviceType === "buffet" ? totalGuests : 1;

const subtotal =
  quantity * item.price * guestMultiplier;

                return (
                  <div
                    key={item.name}
                    className="grid gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 md:grid-cols-[1fr_auto_auto] md:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-white">
                        {item.name}
                      </h3>

                    <p className="mt-1 text-sm text-yellow-400">
  ${item.price.toFixed(2)}{" "}
  {serviceType === "buffet"
    ? "per guest"
    : "each"}
</p>
                    </div>

                    <QuantityControl
                      name={item.name}
                      quantity={quantity}
                      onDecrease={() =>
                        decreaseQuantity(
                          addOnQuantities,
                          setAddOnQuantities,
                          item.name,
                        )
                      }
                      onIncrease={() =>
                        increaseQuantity(
                          addOnQuantities,
                          setAddOnQuantities,
                          item.name,
                        )
                      }
                      onChange={(value) =>
                        updateQuantity(
                          setAddOnQuantities,
                          item.name,
                          value,
                        )
                      }
                    />

                    <div className="min-w-28 text-left md:text-right">
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        Subtotal
                      </p>

                      <p className="mt-1 text-lg font-bold text-white">
                        ${subtotal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
                         })}
          </div>
        </details>
      </section>


          {/* Event Setup */}
          <section>
            <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-yellow-400">
                  Event Setup
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Select either option or choose both. Setup services are charged per guest and added separately to the event spend.
                </p>
              </div>

              <div className="rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-5 py-3">
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Setup Total
                </p>

                <p className="mt-1 text-2xl font-bold text-yellow-400">
                  ${setupFee.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <label
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition ${
                  tablesAndChairsSelected
                    ? "border-yellow-400/60 bg-yellow-400/10"
                    : "border-white/10 bg-black/30 hover:border-yellow-400/60"
                }`}
              >
                <input
                  type="checkbox"
                  name="tablesAndChairs"
                  value="selected"
                  checked={tablesAndChairsSelected}
                  onChange={(event) =>
                    setTablesAndChairsSelected(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 accent-yellow-400"
                />

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold text-white">
                      Tables & Chairs
                    </h3>

                    <span className="font-bold text-yellow-400">
                      $10 per guest
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-400">
                    We provide tables and chairs for all guests.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition ${
                  tableSetupSelected
                    ? "border-yellow-400/60 bg-yellow-400/10"
                    : "border-white/10 bg-black/30 hover:border-yellow-400/60"
                }`}
              >
                <input
                  type="checkbox"
                  name="tableSetup"
                  value="selected"
                  checked={tableSetupSelected}
                  onChange={(event) =>
                    setTableSetupSelected(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 accent-yellow-400"
                />

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold text-white">
                      Tableware, Flowers & Table Lighting
                    </h3>

                    <span className="font-bold text-yellow-400">
                      $10 per guest
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-400">
                    Includes tableware, floral arrangements and tabletop lighting.
                  </p>
                </div>
              </label>
            </div>

            {tablesAndChairsSelected && tableSetupSelected && (
              <div className="mt-5 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5">
                <p className="font-bold text-yellow-400">
                  Combined Event Setup: $20 per guest
                </p>

                <p className="mt-2 text-sm text-gray-300">
                  Both setup services are selected. The system automatically calculates $10 + $10 = $20 per guest.
                </p>
              </div>
            )}
            {/* Event Setup Photos */}
            <div className="mt-6">
              <h3 className="mb-2 text-xl font-bold text-yellow-400">
                Event Setup Inspiration
              </h3>

              <p className="mb-4 text-sm text-gray-400">
                See our event setup options and get inspired for your celebration.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src="/images/event-setup-1.jpg"
                    alt="Event setup with tables and chairs"
                    className="h-64 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src="/images/event-setup-2.jpg"
                    alt="Event setup with tableware and flowers"
                    className="h-64 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src="/images/event-setup-3.jpg"
                    alt="Event setup with table lighting"
                    className="h-64 w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <SummaryBox
                label="Selected Setup"
                value={setupOptionLabel}
              />

              <SummaryBox
                label="Price Per Guest"
                value={`$${setupPricePerPerson.toFixed(2)}`}
              />

              <SummaryBox
                label="Setup Fee"
                value={`$${setupFee.toFixed(2)}`}
                highlighted
              />
            </div>
          </section>

          {/* Allergies */}
          <section>
            <h2 className="text-2xl font-bold text-yellow-400">
              Food Allergies
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Select all that apply. Serious allergies should
              also be explained in the special requests
              section.
            </p>

            <details className="group mt-4">
  <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold text-white">
    <span>Select allergies</span>
    <span className="text-yellow-400 group-open:hidden">Show</span>
    <span className="hidden text-yellow-400 group-open:inline">Hide</span>
  </summary>

  <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {allergies.map((allergy) => (
                <label
                  key={allergy}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 transition hover:border-yellow-400/60"
                >
                  <input
                    type="checkbox"
                    name="allergies"
                    value={allergy}
                    checked={selectedAllergies.includes(
                      allergy,
                    )}
                    onChange={(event) =>
                      handleAllergyChange(
                        allergy,
                        event.target.checked,
                      )
                    }
                    className="h-4 w-4 accent-yellow-400"
                  />

                  <span className="text-sm text-gray-200">
                    {allergy}
                  </span>
                </label>
              ))}
            </div>

            {selectedAllergies.includes("Other") && (
              <div className="mt-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-gray-200">
                    Describe Other Allergies
                  </span>

                  <textarea
                    name="otherAllergies"
                    rows={3}
                    placeholder="Please describe the allergy and severity."
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
                  />
                </label>
              </div>
            )}
            </details>
          </section>

          {/* Dietary Preferences */}
          <CheckboxSection
            title="Dietary Preferences"
            description="Select any dietary preferences for your group."
            name="dietaryPreferences"
            options={dietaryPreferences}
          />

          {/* Special Requests */}
          <section>
            <h2 className="text-2xl font-bold text-yellow-400">
              Special Requests
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Tell us about children, setup details, parking
              instructions, accessibility needs or other
              important requests.
            </p>

            <textarea
              name="specialRequests"
              rows={6}
              placeholder="Please enter any special requests or important event details."
              className="mt-6 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
            />
          </section>

          {/* Estimated Price */}
          <section className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-6">
            <h2 className="text-2xl font-bold text-yellow-400">
              Estimated Price
            </h2>

            <div className="mt-6 space-y-4">
              <PriceRow
                label={`Food Total (${totalGuests} guests)`}
                value={totalGuests === 0 ? 0 : chargedGuestTotal}
              />

             
              

              <PriceRow
                label="Add-ons Total"
                value={addOnsTotal}
              />
              {discount > 0 && (
  <PriceRow
    label="Promotion Discount"
    value={-discount}
  />
)}
<div className="mt-4 mb-4">
  <label className="block text-sm text-gray-300 mb-2">
    Promotion Code
  </label>

  <div className="flex gap-2">
    <input
      type="text"
      placeholder="Enter promo code"
        value={promoCode}
  onChange={(e) => setPromoCode(e.target.value)}
      className="flex-1 h-11 rounded-lg border border-white/15 bg-black px-4 text-white"
    />

    <button
      type="button"
      onClick={() => {
    if (promoCode.trim().toUpperCase() === "FIRST50") {
      setDiscount(50);
      alert("Promo code applied!");
    } else {
      setDiscount(0);
      alert("Invalid promo code");
    }
  }}
      className="px-5 rounded-lg bg-yellow-400 text-black font-semibold"
    >
      Apply
    </button>
  </div>
</div>
              <PriceRow
                label="Travel Fee"
                value={travelFee}
              />

              <PriceRow
                label={`Event Setup — ${setupOptionLabel}`}
                value={setupFee}
              />
<PriceRow
                label={
                  salesTaxRate === null
                    ? "Sales Tax (enter complete event address)"
                    : `Sales Tax (${(salesTaxRate * 100).toFixed(2)}%)`
                }
                value={salesTax}
              />
              <div className="border-t border-yellow-400/20 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-bold text-white">
                    Estimated Total
                  </span>

                  <span className="text-3xl font-bold text-yellow-400">
                    ${estimatedTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-yellow-400/20 pt-5">
              <p className="text-sm text-gray-300">
                Included proteins:{" "}
                <strong className="text-white">
                  {totalIncludedProteinAllowance}
                </strong>
              </p>

              {complimentaryProteinAllowance > 0 && (
                <p className="mt-2 text-sm text-yellow-400">
                  Your minimum event spend includes{" "}
                  {complimentaryProteinAllowance} protein portions.
                </p>
              )}
            </div>

            <p className="mt-5 text-xs leading-5 text-gray-400">
              This is an estimated total. The travel fee is
              calculated from the event address and included
              above. Final pricing may change if the address,
              menu details, or other event requirements change.
            </p>
          </section>

          {/* Submit */}
          <div className="border-t border-white/10 pt-8">
            <label className="flex items-start gap-3 text-sm text-gray-400">
              <input
                type="checkbox"
                name="acknowledgement"
                  required
                className="mt-1 h-4 w-4 accent-yellow-400"
              />

              <span className="text-2xl leading-8">
                Payment of the deposit confirms your booking and secures your event date. Song Teppanyaki will follow up with you regarding the remaining details.
              </span>
            </label>

  <p className="mt-4 text-lg md:text-xl font-semibold leading-8 text-yellow-300">
  Chef tips are not included in the estimated total.
</p>

<p className="mt-2 text-base md:text-lg leading-7 text-gray-300">
  Tips are voluntary. A 20%-30% tip is customary for this type of service and may be given based on your satisfaction with the chef's service.
</p>

<p className="mt-2 text-lg md:text-xl font-semibold text-yellow-300">
  Please give tips directly to the chef.
</p>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-yellow-500 px-8 py-4 text-lg font-bold text-black transition hover:bg-yellow-400"
            >
               SUBMIT BOOKING REQUEST — $100 DEPOSIT
</button>
          {/* Optional photo and video marketing consent */}
<div className="mt-5 border-t border-white/10 pt-4">
  <label className="flex items-start gap-3 text-sm text-gray-300">
    <input
  type="checkbox"
  name="mediaConsent"
  checked={mediaConsent}
  onChange={(e) => setMediaConsent(e.target.checked)}
  className="mt-1 h-4 w-4 shrink-0 accent-yellow-500"
/>
    <span>
      <span className="font-semibold text-white">
        Photo & Video Marketing Consent (Optional)
      </span>
      <span className="mt-1 block leading-relaxed">
        I agree that Song Teppanyaki may use photos and videos taken during my event for marketing and advertising purposes, including on its website, social media platforms, and promotional materials. I understand that I will not receive compensation for such use.
      </span>
      <span className="mt-2 block text-xs text-gray-400">
        Optional. This consent is not required to complete your booking.
      </span>
    </span>
  </label>
</div>
          </div>
        </form>
      </div>
    </main>
  );
}

type FormInputProps = {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
};

function FormInput({
  label,
  name,
  type,
  placeholder,
  required,
  value,
  onChange,
}: FormInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-200">
        {label}
      </span>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={
          onChange
            ? (event) => onChange(event.target.value)
            : undefined
        }
        className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
      />
    </label>
  );
}

type QuantityControlProps = {
  name: string;
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  onChange: (value: number) => void;
};

function QuantityControl({
  name,
  quantity,
  onDecrease,
  onIncrease,
  onChange,
}: QuantityControlProps) {
  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={onDecrease}
        aria-label={`Decrease ${name} quantity`}
        className="flex h-11 w-11 items-center justify-center rounded-l-xl border border-white/15 bg-white/5 text-xl font-bold transition hover:border-yellow-400 hover:text-yellow-400"
      >
        −
      </button>

      <input
        type="number"
        min="0"
        max="100"
        step="1"
        value={quantity}
        onChange={(event) =>
      onChange(Math.round(Number(event.target.value)))
        }
        aria-label={`${name} quantity`}
        className="h-11 w-20 border-y border-white/15 bg-black text-center text-lg font-semibold text-white outline-none focus:border-yellow-400"
      />

      <button
        type="button"
        onClick={onIncrease}
        aria-label={`Increase ${name} quantity`}
        className="flex h-11 w-11 items-center justify-center rounded-r-xl border border-white/15 bg-white/5 text-xl font-bold transition hover:border-yellow-400 hover:text-yellow-400"
      >
        +
      </button>
    </div>
  );
}

type SummaryBoxProps = {
  label: string;
  value: string;
  highlighted?: boolean;
};

function SummaryBox({
  label,
  value,
  highlighted = false,
}: SummaryBoxProps) {
  return (
    <div
      className={
        highlighted
          ? "flex items-center justify-between rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5"
          : "flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5"
      }
    >
      <span className="font-semibold text-white">
        {label}
      </span>

      <span
        className={
          highlighted
            ? "text-2xl font-bold text-yellow-400"
            : "text-2xl font-bold text-white"
        }
      >
        {value}
      </span>
    </div>
  );
}

type ProteinSummaryCardProps = {
  label: string;
  value: number;
  description: string;
  highlighted?: boolean;
  warning?: boolean;
};

function ProteinSummaryCard({
  label,
  value,
  description,
  highlighted = false,
  warning = false,
}: ProteinSummaryCardProps) {
  const className = warning
    ? "rounded-2xl border border-red-500/50 bg-red-500/10 p-5"
    : highlighted
      ? "rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-5"
      : "rounded-2xl border border-white/10 bg-white/5 p-5";

  return (
    <div className={className}>
      <p className="text-sm text-gray-300">{label}</p>

      <p
        className={`mt-2 text-3xl font-bold ${
          warning
            ? "text-red-400"
            : highlighted
              ? "text-yellow-400"
              : "text-white"
        }`}
      >
        {value}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}

type PriceRowProps = {
  label: string;
  value: number;
};

function PriceRow({
  label,
  value,
}: PriceRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-gray-300">{label}</span>

      <span className="text-lg font-semibold text-white">
        ${value.toFixed(2)}
      </span>
    </div>
  );
}

type CheckboxSectionProps = {
  title: string;
  description: string;
  name: string;
  options: string[];
};
function CheckboxSection({
  title,
  description,
  name,
  options,
}: CheckboxSectionProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-yellow-400">
        {title}
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        {description}
      </p>

      <details className="group mt-4">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold text-white">
          <span>Select preferences</span>
          <span className="text-yellow-400 group-open:hidden">Show</span>
          <span className="hidden text-yellow-400 group-open:inline">Hide</span>
        </summary>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 transition hover:border-yellow-400/60"
            >
              <input
                type="checkbox"
                name={name}
                value={option}
                className="h-4 w-4 accent-yellow-400"
              />

              <span className="text-sm text-gray-200">
                {option}
              </span>
            </label>
          ))}
        </div>
      </details>
    </section>
  );
}