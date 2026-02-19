function AtRisk() {
  return (
    <>
      <div className="segment-banner">
        <strong>At Risk</strong>
        <p>132 customers • 18% revenue share • Avg spend ₹1,600</p>
      </div>

      <div className="segment-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Last Purchase</th>
              <th>Total Spend</th>
              <th>Orders</th>
              <th>City</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Kavita Singh</td>
              <td>Dec 15, 2025</td>
              <td>₹12,400</td>
              <td>4</td>
              <td>Chennai</td>
            </tr>

            <tr>
              <td>Rohit Kumar</td>
              <td>Nov 28, 2025</td>
              <td>₹8,900</td>
              <td>3</td>
              <td>Bangalore</td>
            </tr>

            <tr>
              <td>Sita Nair</td>
              <td>Dec 2, 2025</td>
              <td>₹15,200</td>
              <td>5</td>
              <td>Kochi</td>
            </tr>

            <tr>
              <td>Vikram Joshi</td>
              <td>Nov 10, 2025</td>
              <td>₹6,800</td>
              <td>2</td>
              <td>Jaipur</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AtRisk;
