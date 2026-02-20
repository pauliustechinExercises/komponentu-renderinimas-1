const Form = () => {
  return (
    <>
      <h1  className="text-xl pb-8">SUBSCRIBE</h1>
      <p className="pb-8">Sign up with your email address to receive news and updates</p>
      <form action="#">
        <div className="flex gap-2 justify-center pb-4">
          <input type="text" name="fname" id="fname" placeholder="First name" />
          <input type="text" name="lname" id="lname" placeholder="Last name" />
          <input type="text" name="email" id="email" placeholder="Email" />
        </div>
        <button type="submit" className="bg-red-400 p-2 text-white w-2xs rounded-md">Subscribe</button>
      </form>
    </>
  );
};

export default Form;
