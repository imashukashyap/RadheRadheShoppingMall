import './Container.css';

export function Container({ children, className = '', as: Component = 'div' }) {
  const classes = className ? `container ${className}` : 'container';
  return <Component className={classes}>{children}</Component>;
}
