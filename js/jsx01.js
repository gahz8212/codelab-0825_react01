const { useState } = React;
const app = document.querySelector("#app");
const root = ReactDOM.createRoot(app);
const FormWrapper = ({ onGetPrd, onResetPrd, onSearch }) => {
  const [search, setSearch] = useState("");
  const removeSearchText = () => {
    setSearch("");
    onSearch("");
  };
  const onChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <>
      <form>
        <input
          type="text"
          className="searchInput"
          value={search}
          onChange={onChange}
        />
        <span
          className={`fa fa-times btn-delete ${search ? "active" : ""}`}
          onClick={removeSearchText}
        ></span>
      </form>
      <button onClick={onGetPrd}>상품 가져오기</button>
      <button onClick={onResetPrd}>상품 지우기</button>
    </>
  );
};
const WrapPrd = ({ title, img, description }) => (
  <div className="wrapper-prd">
    <img src={img} alt="foods" />
    <h2 className="title">{title}</h2>
    <div className="description">{description}</div>
  </div>
);
const Containers = (props) => {
  const [prdList, setPrdList] = useState([]);
  const [prdList2, setPrdList2] = useState([]);
  const onGetPrd = async () => {
    const {
      data: { list },
    } = await axios.get("../mock/prd.json");
    setPrdList(list);
    setPrdList2(list);
  };
  const onResetPrd = () => {
    setPrdList([]);
    setPrdList2([]);
  };
  const onSearch = (search) => {
    console.log("search", search);
    if (search === "") {
      setPrdList2(prdList);
    } else {
      const searchList = prdList.filter(
        (item) =>
          item.title.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search)
      );
      setPrdList2(searchList);
    }
  };
  return (
    <div className="containers">
      <FormWrapper
        onSearch={onSearch}
        onGetPrd={onGetPrd}
        onResetPrd={onResetPrd}
      />
      <div className="WrapperPrd">
        {prdList2.map((item) => (
          <WrapPrd
            key={item.id}
            title={item.title}
            img={item.img}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};
root.render(<Containers />);
