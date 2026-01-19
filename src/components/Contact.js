const Contact = () => {
  return (
    <div className="text-center">
      <h1 className="font-bold text-2xl p-4 m-4"> Contact Us</h1>
      <form>
        <input
          type="text"
          placeholder="Name"
          className="m-2 p-2 border border-black"
        />
        <input
          type="text"
          placeholder="Messages"
          className="m-2 p-2 border border-black"
        />
        <button className="m-2 p-2 border border-black bg-gray-200 rounded-lg">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
