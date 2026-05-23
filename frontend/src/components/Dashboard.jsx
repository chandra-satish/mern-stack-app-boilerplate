import React, { useState, useEffect } from 'react';

const Dashboard = ({ user, onLogout }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ productsCount: 0, categoriesCount: 0 });

  useEffect(() => {
    const fetchCatalogData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        
        // Fetch Categories
        const catRes = await fetch('http://localhost:5000/api/categories', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const catData = await catRes.json();
        
        // Fetch Products
        const prodRes = await fetch('http://localhost:5000/api/products', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const prodData = await prodRes.json();

        const categoriesList = catData.data || [];
        const productsList = prodData.data || [];

        setCategories(categoriesList);
        setProducts(productsList);
        setStats({
          productsCount: productsList.length,
          categoriesCount: categoriesList.length
        });
      } catch (err) {
        console.error('Failed to load dashboard metrics', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogData();
  }, []);

  return (
    <div style={styles.container}>
      {/* Premium Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoText}>ORGANIC PORTAL</span>
        </div>
        <div style={styles.userInfo}>
          <span style={styles.userBadge}>{user.role.toUpperCase()}</span>
          <span style={styles.userName}>{user.name}</span>
          <button onClick={onLogout} style={styles.logoutButton}>Sign Out</button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main style={styles.main}>
        <div style={styles.welcomeSection}>
          <h1 style={styles.welcomeTitle}>Welcome to your Workspace, {user.name.split(' ')[0]}</h1>
          <p style={styles.welcomeSubtitle}>Manage your profile, browse catalog items, and view catalog analytics.</p>
        </div>

        {/* Dashboard Cards Row */}
        <div style={styles.cardGrid}>
          {/* Profile Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Profile Information</h3>
            <div style={styles.profileDetail}>
              <span style={styles.detailLabel}>Email</span>
              <span style={styles.detailValue}>{user.email}</span>
            </div>
            <div style={styles.profileDetail}>
              <span style={styles.detailLabel}>Account Role</span>
              <span style={styles.detailValue}>{user.role}</span>
            </div>
            <div style={styles.profileDetail}>
              <span style={styles.detailLabel}>Member Since</span>
              <span style={styles.detailValue}>{new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          {/* Stats Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Catalog Overview</h3>
            <div style={styles.statsRow}>
              <div style={styles.statBox}>
                <span style={styles.statNumber}>{stats.productsCount}</span>
                <span style={styles.statLabel}>Products</span>
              </div>
              <div style={styles.statBox}>
                <span style={styles.statNumber}>{stats.categoriesCount}</span>
                <span style={styles.statLabel}>Categories</span>
              </div>
            </div>
            <p style={styles.statsHelpText}>Administrative metrics loaded from connected API.</p>
          </div>
        </div>

        {/* Displaying Categories and Products Lists */}
        <div style={styles.listSection}>
          <h2 style={styles.sectionTitle}>Active Categories</h2>
          {loading ? (
            <p style={styles.loadingText}>Loading database records...</p>
          ) : categories.length === 0 ? (
            <div style={styles.emptyState}>
              <p>No categories found in database. Categories can be added via the administrative REST endpoints.</p>
            </div>
          ) : (
            <div style={styles.categoryGrid}>
              {categories.map((cat) => (
                <div key={cat._id} style={styles.categoryCard}>
                  <h4 style={styles.categoryName}>{cat.name}</h4>
                  <p style={styles.categoryCode}>/{cat.slug}</p>
                  <p style={styles.categoryDesc}>{cat.description || 'No description provided.'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: 'var(--bg-color)',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: 'var(--card-bg)',
    borderBottom: '1px solid var(--border-color)',
    padding: '16px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(30, 63, 32, 0.02)',
  },
  logoText: {
    fontFamily: 'Outfit, sans-serif',
    fontSize: '20px',
    fontWeight: '800',
    color: 'var(--primary-color)',
    letterSpacing: '1px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userBadge: {
    fontSize: '11px',
    fontWeight: '700',
    backgroundColor: 'rgba(30, 63, 32, 0.08)',
    color: 'var(--primary-color)',
    padding: '4px 8px',
    borderRadius: '4px',
    letterSpacing: '0.5px',
  },
  userName: {
    fontWeight: '600',
    color: 'var(--text-main)',
    fontSize: '15px',
  },
  logoutButton: {
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: 'var(--primary-color)',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(30, 63, 32, 0.1)',
  },
  main: {
    flex: 1,
    padding: '40px',
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
  },
  welcomeSection: {
    marginBottom: '36px',
  },
  welcomeTitle: {
    fontSize: '32px',
    fontWeight: '700',
    letterSpacing: '-0.5px',
    marginBottom: '8px',
  },
  welcomeSubtitle: {
    color: 'var(--text-muted)',
    fontSize: '16px',
    margin: 0,
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  card: {
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(30, 63, 32, 0.02)',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '20px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '10px',
  },
  profileDetail: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '14px',
    borderBottom: '1px dashed #f2eee4',
  },
  detailLabel: {
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  detailValue: {
    fontWeight: '600',
    color: 'var(--text-main)',
  },
  statsRow: {
    display: 'flex',
    gap: '20px',
    marginBottom: '16px',
  },
  statBox: {
    flex: 1,
    backgroundColor: '#faf9f5',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
  },
  statNumber: {
    display: 'block',
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--primary-color)',
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
  },
  statsHelpText: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    margin: '10px 0 0 0',
    fontStyle: 'italic',
  },
  listSection: {
    marginTop: '40px',
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: '700',
    marginBottom: '20px',
  },
  loadingText: {
    color: 'var(--text-muted)',
    fontStyle: 'italic',
  },
  emptyState: {
    padding: '30px',
    border: '2px dashed var(--border-color)',
    borderRadius: '12px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    backgroundColor: '#ffffff',
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '20px',
  },
  categoryCard: {
    backgroundColor: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 12px rgba(30, 63, 32, 0.01)',
  },
  categoryName: {
    fontSize: '16px',
    fontWeight: '700',
    margin: '0 0 4px 0',
  },
  categoryCode: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    margin: '0 0 10px 0',
    fontFamily: 'monospace',
  },
  categoryDesc: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    margin: 0,
    lineHeight: '1.4',
  },
};

export default Dashboard;
