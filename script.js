class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      portfolio: [
        { name: "Apple", shares_owned: 10, cost_per_share: 150, market_price: 180 },
        { name: "Microsoft", shares_owned: 5, cost_per_share: 300, market_price: 340 },
        { name: "Example Stock", shares_owned: 20, cost_per_share: 50, market_price: 40 }
      ],
      form: {
        name: "",
        shares_owned: 0,
        cost_per_share: 0,
        market_price: 0
      }
    };

    this.removeStock = this.removeStock.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.handleFormChange = this.handleFormChange.bind(this);
    this.addStock = this.addStock.bind(this);
  }

  removeStock(index) {
    const portfolio = this.state.portfolio.slice();
    portfolio.splice(index, 1);
    this.setState({ portfolio: portfolio });
  }

  handleChange(event, index) {
    const portfolio = this.state.portfolio.slice();
    const name = event.target.name;
    const value = event.target.value;

    portfolio[index] = { ...portfolio[index] };
    portfolio[index][name] = value;

    this.setState({ portfolio: portfolio });
  }

  handleFormChange(event) {
    const name = event.target.name;
    const value = event.target.value;
    const form = { ...this.state.form };
    form[name] = value;

    this.setState({ form: form });
  }

  addStock(event) {
    event.preventDefault();

    const portfolio = this.state.portfolio.slice();
    portfolio.push(this.state.form);

    this.setState({
      portfolio: portfolio,
      form: {
        name: "",
        shares_owned: 0,
        cost_per_share: 0,
        market_price: 0
      }
    });
  }

  render() {
    const portfolio = this.state.portfolio;
    const form = this.state.form;

    const totalValue = portfolio.reduce((sum, stock) => {
      return sum + stock.shares_owned * stock.market_price;
    }, 0);

    const totalCost = portfolio.reduce((sum, stock) => {
      return sum + stock.shares_owned * stock.cost_per_share;
    }, 0);

    const totalGain = totalValue - totalCost;

    return (
      <main>
        <h1>Stock Portfolio</h1>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Shares Owned</th>
                <th>Cost per share ($)</th>
                <th>Market Price ($)</th>
                <th>Market Value ($)</th>
                <th>Gain / Loss ($)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((stock, index) => {
                const marketValue = stock.shares_owned * stock.market_price;
                const gainLoss = marketValue - stock.shares_owned * stock.cost_per_share;

                return (
                  <tr key={index}>
                    <td>{stock.name}</td>
                    <td>
                      <input type="number" min="0" name="shares_owned"
                        aria-label="Shares owned" value={stock.shares_owned}
                        onChange={event => this.handleChange(event, index)} />
                    </td>
                    <td>
                      <input type="number" min="0" step="any" name="cost_per_share"
                        aria-label="Cost per share" value={stock.cost_per_share}
                        onChange={event => this.handleChange(event, index)} />
                    </td>
                    <td>
                      <input type="number" min="0" step="any" name="market_price"
                        aria-label="Market price" value={stock.market_price}
                        onChange={event => this.handleChange(event, index)} />
                    </td>
                    <td>{marketValue.toFixed(2)}</td>
                    <td>{gainLoss.toFixed(2)}</td>
                    <td>
                      <button onClick={() => this.removeStock(index)}>Remove</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2>Add a stock</h2>
        <form onSubmit={this.addStock}>
          <label>Name
            <input name="name" type="text" required
              value={form.name} onChange={this.handleFormChange} />
          </label>
          <label>Shares
            <input name="shares_owned" type="number" min="0" required
              value={form.shares_owned} onChange={this.handleFormChange} />
          </label>
          <label>Cost
            <input name="cost_per_share" type="number" min="0" step="any" required
              value={form.cost_per_share} onChange={this.handleFormChange} />
          </label>
          <label>Market price
            <input name="market_price" type="number" min="0" step="any" required
              value={form.market_price} onChange={this.handleFormChange} />
          </label>
          <button type="submit">Add stock</button>
        </form>

        <p>Portfolio value: ${totalValue.toFixed(2)}</p>
        <p>Portfolio gain / loss: ${totalGain.toFixed(2)}</p>
      </main>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Portfolio />);
