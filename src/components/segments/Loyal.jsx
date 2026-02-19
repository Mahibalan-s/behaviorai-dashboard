function Loyal() {
  return (
    <>
      <div className="segment-banner">
        <strong>Loyal Customers</strong>
        <p>320 customers • 45% revenue share • Avg spend ₹3,200</p>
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
              <td>Priya Sharma</td>
              <td>Feb 10, 2026</td>
              <td>₹48,200</td>
              <td>14</td>
              <td>Mumbai</td>
            </tr>

            <tr>
              <td>Arjun Patel</td>
              <td>Feb 8, 2026</td>
              <td>₹35,800</td>
              <td>11</td>
              <td>Bangalore</td>
            </tr>

            <tr>
              <td>Meera Reddy</td>
              <td>Feb 12, 2026</td>
              <td>₹29,400</td>
              <td>9</td>
              <td>Hyderabad</td>
            </tr>

            <tr>
              <td>Rahul Verma</td>
              <td>Feb 5, 2026</td>
              <td>₹22,100</td>
              <td>8</td>
              <td>Delhi</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Loyal;
