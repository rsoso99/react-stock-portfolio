const emptyStock = () => ({ name: "", shares: "", cost: "", price: "" });
const money = (value) => Number(value).toFixed(2);
const gain = (stock) => stock.shares * (stock.price - stock.cost);

class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      stocks: [
        { id: 1, name: "Apple", shares: 10, cost: 150, price: 180 },
        { id: 2, name: "Microsoft", shares: 5, cost: 300, price: 340 }
      ],
      form: emptyStock()
    };
    this.nextId = 3;
  }

  editStock(id, field, value) {
    this.setState(({ stocks }) => ({
      stocks: stocks.map(stock => stock.id === id ? { ...stock, [field]: value } : stock)
    }));
  }

  removeStock(id) {
    this.setState(({ stocks }) => ({ stocks: stocks.filter(stock => stock.id !== id) }));
  }

  addStock(event) {
    event.preventDefault();
    if (!this.state.form.name.trim()) return;
    const stock = { ...this.state.form, name: this.state.form.name.trim(), id: this.nextId++ };
    this.setState(({ stocks }) => ({ stocks: [...stocks, stock], form: emptyStock() }));
  }

  render() {
    const { stocks, form } = this.state;
    const value = stocks.reduce((sum, stock) => sum + stock.shares * stock.price, 0);
    const totalGain = stocks.reduce((sum, stock) => sum + gain(stock), 0);
    const fields = ["name", "shares", "cost", "price"];
    return (
      <main>
        <h1>Stock Portfolio</h1>
        <div className="table-wrap">
          <table>
            <thead><tr>
              <th>Stock</th><th>Shares</th><th>Cost / share</th><th>Market price</th>
              <th>Market value</th><th>Gain / loss</th><th>Action</th>
            </tr></thead>
            <tbody>
              {stocks.map(stock => (
                <tr key={stock.id}>
                  {fields.map(field => (
                    <td key={field}>
                      <input aria-label={field + " for " + stock.name}
                        type={field === "name" ? "text" : "number"}
                        min={field === "shares" ? "1" : "0"} step={field === "shares" ? "1" : "any"}
                        value={stock[field]}
                        onChange={event => {
                          const v = event.target.value;
                          if (field === "name" || (Number(v) >= (field === "shares" ? 1 : 0) && (field !== "shares" || Number.isInteger(Number(v)))))
                            this.editStock(stock.id, field, v);
                        }} />
                    </td>
                  ))}
                  <td>{money(stock.shares * stock.price)}</td>
                  <td className={gain(stock) < 0 ? "loss" : "profit"}>{money(gain(stock))}</td>
                  <td><button onClick={() => this.removeStock(stock.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Portfolio market value {money(value)}</p>
        <p>Portfolio gain / loss <span className={totalGain < 0 ? "loss" : "profit"}>{money(totalGain)}</span></p>
        <h2>Add a stock</h2>
        <form onSubmit={event => this.addStock(event)}>
          {fields.map(field => (
            <label key={field}>{field}
              <input required type={field === "name" ? "text" : "number"}
                min={field === "shares" ? "1" : "0"} step={field === "shares" ? "1" : "any"}
                value={form[field]} onChange={event => {
                  const value = event.target.value;
                  this.setState(({ form }) => ({ form: { ...form, [field]: value } }));
                }} />
            </label>
          ))}
          <button type="submit">Add stock</button>
        </form>
      </main>
    );
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(<Portfolio />);
