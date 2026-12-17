import {
  CheckCircle,
  XCircle,
  FileText
} from "lucide-react";

function Statistics() {

  const stats = [
    {
      title: "Total Applications",
      value: "45,445",
      icon: <FileText size={25} />
    },
    {
      title: "Approved",
      value: "38,094",
      percentage: "83.82%",
      icon: <CheckCircle size={25} />
    },
    {
      title: "Refused",
      value: "7,351",
      percentage: "16.18%",
      icon: <XCircle size={25} />
    }
  ];

  return (
    <section className="statistics" id="statistics">

      <div className="section-heading">
        <span>VISA INSIGHTS</span>

        <h2>Decision Statistics</h2>

        <p>
          Overview of the available Irish visa decision dataset.
        </p>
      </div>

      <div className="stats-grid">

        {stats.map((stat, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">
              {stat.icon}
            </div>

            <p>{stat.title}</p>

            <h2>{stat.value}</h2>

            {stat.percentage && (
              <span>{stat.percentage}</span>
            )}

          </div>

        ))}

      </div>

      <p className="data-disclaimer">
        Statistics reflect the currently loaded dataset,
        not all Irish visa applications.
      </p>

    </section>
  );
}

export default Statistics;