function NewCustomers() {
  return (
    <>
      <div className="segment-banner">
        <strong>New Customers</strong>
        <p>210 customers • First purchase in last 30 days</p>
      </div>

      <div className="segment-table">
        <table>
          <tbody>
            <tr>
              <td>Aman Gupta</td>
              <td>Feb 15, 2026</td>
              <td>₹2,100</td>
              <td>1</td>
              <td>Pune</td>
            </tr>

            <tr>
              <td>Sneha Kapoor</td>
              <td>Feb 14, 2026</td>
              <td>₹1,800</td>
              <td>1</td>
              <td>Delhi</td>
            </tr>

            <tr>
              <td>Karan Shah</td>
              <td>Feb 12, 2026</td>
              <td>₹2,500</td>
              <td>1</td>
              <td>Ahmedabad</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default NewCustomers;
