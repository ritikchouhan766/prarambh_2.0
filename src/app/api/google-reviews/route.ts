const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const GOOGLE_PLACE_ID = process.env.GOOGLE_PLACE_ID;

export const revalidate = 21600;

interface GoogleReview {
  author_name?: string;
  rating?: number;
  text?: string;
  relative_time_description?: string;
  time?: number;
}

interface GooglePlaceDetails {
  result?: {
    rating?: number;
    user_ratings_total?: number;
    reviews?: GoogleReview[];
  };
  status?: string;
  error_message?: string;
}

export async function GET() {
  if (!GOOGLE_MAPS_API_KEY) {
    return Response.json(
      { success: false, message: "Google review integration is not configured.", reviews: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    let placeId = GOOGLE_PLACE_ID;

    if (!placeId) {
      const searchUrl = new URL("https://maps.googleapis.com/maps/api/place/findplacefromtext/json");
      searchUrl.searchParams.set("input", "Prarambh Child Rehabilitation center Jodhpur Rajasthan");
      searchUrl.searchParams.set("inputtype", "textquery");
      searchUrl.searchParams.set("fields", "place_id,name,rating,user_ratings_total");
      searchUrl.searchParams.set("key", GOOGLE_MAPS_API_KEY);

      const searchResponse = await fetch(searchUrl, { cache: "no-store" });
      const searchData = await searchResponse.json() as {
        candidates?: Array<{ place_id?: string }>;
        status?: string;
        error_message?: string;
      };
      placeId = searchData.candidates?.[0]?.place_id;
      if (!placeId) {
        return Response.json(
          { success: false, message: searchData.error_message || "Google Place was not found.", reviews: [] },
          { status: 404, headers: { "Cache-Control": "no-store" } },
        );
      }
    }

    const detailsUrl = new URL("https://maps.googleapis.com/maps/api/place/details/json");
    detailsUrl.searchParams.set("place_id", placeId);
    detailsUrl.searchParams.set("fields", "name,rating,user_ratings_total,reviews");
    detailsUrl.searchParams.set("language", "en");
    detailsUrl.searchParams.set("key", GOOGLE_MAPS_API_KEY);

    const response = await fetch(detailsUrl, {
      cache: "no-store",
    });
    const data = await response.json() as GooglePlaceDetails;

    if (!response.ok || data.status !== "OK" || !data.result) {
      return Response.json(
        { success: false, message: data.error_message || "Google reviews could not be loaded.", reviews: [] },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const reviews = (data.result.reviews ?? [])
      .filter((review) => typeof review.text === "string" && review.text.trim().length > 0)
      .slice(0, 10)
      .map((review) => ({
        name: review.author_name?.trim() || "Google reviewer",
        rating: typeof review.rating === "number" ? review.rating : null,
        text: review.text?.trim() || "",
        relativeTime: review.relative_time_description || "",
        time: typeof review.time === "number" ? review.time : null,
      }));

    return Response.json(
      {
        success: true,
        rating: data.result.rating ?? null,
        reviewCount: data.result.user_ratings_total ?? null,
        reviews,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return Response.json(
      { success: false, message: "Google reviews could not be loaded.", reviews: [] },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
