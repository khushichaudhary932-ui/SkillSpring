
function PageHeader({ tag, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{tag}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export default PageHeader;
