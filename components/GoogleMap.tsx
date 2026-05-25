type GoogleMapProps = {
  address: string;
  title?: string;
};

export default function GoogleMap({
  address,
  title = "Our Location",
}: GoogleMapProps) {
  // Encode the address for the URL
  const encodedAddress = encodeURIComponent(address);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    console.warn(
      "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set. Map will not display.",
    );
    return (
      <div className="bg-gray-200 rounded-lg h-full flex items-center justify-center">
        <p className="text-gray-600 text-sm">
          Map not configured. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.
        </p>
      </div>
    );
  }

  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "300px" }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapUrl}
        title={title}
      />
    </div>
  );
}
