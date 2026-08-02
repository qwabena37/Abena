function TopBar() {
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-black text-white text-center py-2">
      {date}
    </div>
  );
}

export default TopBar;