const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] min-w-[300px] bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-lg p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-2">
        🚀 Hello from Your Extension!
      </h1>
      <p className="text-blue-900 text-center mb-4">
        Welcome to your <span className="font-semibold">WXT template</span>{" "}
        popup.
        <br />
        Happy coding and enjoy building awesome browser features!
      </p>
      <span className="inline-block px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-xs font-medium">
        Powered by Tailwind CSS 💙
      </span>
    </div>
  );
};

export default App;
