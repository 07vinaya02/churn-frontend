import { useState } from 'react';
import { Container, Paper, Typography, TextField, Select, MenuItem, FormControl, InputLabel, Button, Box, LinearProgress, CircularProgress, Grid, Card, CardContent } from '@mui/material';

function App() {
  const initialFormData = {
    gender: 'Male',
    SeniorCitizen: '0',
    Partner: 'No',
    Dependents: 'No',
    tenure: '',
    PhoneService: 'Yes',
    MultipleLines: 'No',
    InternetService: 'DSL',
    OnlineSecurity: 'No',
    OnlineBackup: 'No',
    DeviceProtection: 'No',
    TechSupport: 'No',
    StreamingTV: 'No',
    StreamingMovies: 'No',
    Contract: 'Month-to-month',
    PaperlessBilling: 'No',
    PaymentMethod: 'Electronic check',
    MonthlyCharges: '',
    TotalCharges: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const encodeFeatures = (data) => {
    return [
      data.gender === 'Male' ? 1 : 0,
      parseInt(data.SeniorCitizen),
      data.Partner === 'Yes' ? 1 : 0,
      data.Dependents === 'Yes' ? 1 : 0,
      parseFloat(data.tenure) || 0,
      data.PhoneService === 'Yes' ? 1 : 0,
      data.MultipleLines === 'No' ? 0 : data.MultipleLines === 'Yes' ? 1 : 2,
      data.InternetService === 'DSL' ? 0 : data.InternetService === 'Fiber optic' ? 1 : 2,
      data.OnlineSecurity === 'No' ? 0 : data.OnlineSecurity === 'Yes' ? 1 : 2,
      data.OnlineBackup === 'No' ? 0 : data.OnlineBackup === 'Yes' ? 1 : 2,
      data.DeviceProtection === 'No' ? 0 : data.DeviceProtection === 'Yes' ? 1 : 2,
      data.TechSupport === 'No' ? 0 : data.TechSupport === 'Yes' ? 1 : 2,
      data.StreamingTV === 'No' ? 0 : data.StreamingTV === 'Yes' ? 1 : 2,
      data.StreamingMovies === 'No' ? 0 : data.StreamingMovies === 'Yes' ? 1 : 2,
      data.Contract === 'Month-to-month' ? 0 : data.Contract === 'One year' ? 1 : 2,
      data.PaperlessBilling === 'Yes' ? 1 : 0,
      data.PaymentMethod === 'Electronic check' ? 0 : data.PaymentMethod === 'Mailed check' ? 1 : data.PaymentMethod === 'Bank transfer (automatic)' ? 2 : 3,
      parseFloat(data.MonthlyCharges) || 0,
      parseFloat(data.TotalCharges) || 0,
    ];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const features = encodeFeatures(formData);
      const response = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ features }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Error predicting churn. Please try again.');
    }
    setLoading(false);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 800 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 2 }}>
          Customer Churn Prediction
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Enter customer details to predict churn probability
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Personal Information */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Personal Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Gender</InputLabel>
                    <Select value={formData.gender} label="Gender" onChange={(e) => handleChange('gender', e.target.value)}>
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Senior Citizen</InputLabel>
                    <Select value={formData.SeniorCitizen} label="Senior Citizen" onChange={(e) => handleChange('SeniorCitizen', e.target.value)}>
                      <MenuItem value="0">No</MenuItem>
                      <MenuItem value="1">Yes</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Partner</InputLabel>
                    <Select value={formData.Partner} label="Partner" onChange={(e) => handleChange('Partner', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Dependents</InputLabel>
                    <Select value={formData.Dependents} label="Dependents" onChange={(e) => handleChange('Dependents', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Account Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Tenure (months)" type="number" value={formData.tenure} onChange={(e) => handleChange('tenure', e.target.value)} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Contract</InputLabel>
                    <Select value={formData.Contract} label="Contract" onChange={(e) => handleChange('Contract', e.target.value)}>
                      <MenuItem value="Month-to-month">Month-to-month</MenuItem>
                      <MenuItem value="One year">One year</MenuItem>
                      <MenuItem value="Two year">Two year</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Paperless Billing</InputLabel>
                    <Select value={formData.PaperlessBilling} label="Paperless Billing" onChange={(e) => handleChange('PaperlessBilling', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select value={formData.PaymentMethod} label="Payment Method" onChange={(e) => handleChange('PaymentMethod', e.target.value)}>
                      <MenuItem value="Electronic check">Electronic check</MenuItem>
                      <MenuItem value="Mailed check">Mailed check</MenuItem>
                      <MenuItem value="Bank transfer (automatic)">Bank transfer (automatic)</MenuItem>
                      <MenuItem value="Credit card (automatic)">Credit card (automatic)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Services
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Phone Service</InputLabel>
                    <Select value={formData.PhoneService} label="Phone Service" onChange={(e) => handleChange('PhoneService', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Multiple Lines</InputLabel>
                    <Select value={formData.MultipleLines} label="Multiple Lines" onChange={(e) => handleChange('MultipleLines', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No phone service">No phone service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Internet Service</InputLabel>
                    <Select value={formData.InternetService} label="Internet Service" onChange={(e) => handleChange('InternetService', e.target.value)}>
                      <MenuItem value="DSL">DSL</MenuItem>
                      <MenuItem value="Fiber optic">Fiber optic</MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Online Security</InputLabel>
                    <Select value={formData.OnlineSecurity} label="Online Security" onChange={(e) => handleChange('OnlineSecurity', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Online Backup</InputLabel>
                    <Select value={formData.OnlineBackup} label="Online Backup" onChange={(e) => handleChange('OnlineBackup', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Device Protection</InputLabel>
                    <Select value={formData.DeviceProtection} label="Device Protection" onChange={(e) => handleChange('DeviceProtection', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Tech Support</InputLabel>
                    <Select value={formData.TechSupport} label="Tech Support" onChange={(e) => handleChange('TechSupport', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Streaming TV</InputLabel>
                    <Select value={formData.StreamingTV} label="Streaming TV" onChange={(e) => handleChange('StreamingTV', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Streaming Movies</InputLabel>
                    <Select value={formData.StreamingMovies} label="Streaming Movies" onChange={(e) => handleChange('StreamingMovies', e.target.value)}>
                      <MenuItem value="No">No</MenuItem>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No internet service">No internet service</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Charges */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Charges
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Monthly Charges ($)" type="number" step="0.01" value={formData.MonthlyCharges} onChange={(e) => handleChange('MonthlyCharges', e.target.value)} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Total Charges ($)" type="number" step="0.01" value={formData.TotalCharges} onChange={(e) => handleChange('TotalCharges', e.target.value)} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Button type="submit" variant="contained" size="large" sx={{ py: 1.5, fontSize: '1.1rem' }}>
            Predict Churn
          </Button>
        </Box>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <CircularProgress />
          </Box>
        )}

        {result && (
          <Paper sx={{ mt: 4, p: 3, bgcolor: result.prediction === 1 ? 'error.light' : 'success.light' }}>
            <Typography variant="h5" component="h3" gutterBottom>
              Prediction Result
            </Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {result.prediction === 1 ? 'Customer will Churn ❌' : 'Customer will Stay ✅'}
            </Typography>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Churn Probability</span>
                <span>{Math.round(result.churn_probability * 100)}%</span>
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={result.churn_probability * 100}
              sx={{
                height: 10,
                borderRadius: 5,
                bgcolor: 'grey.300',
                '& .MuiLinearProgress-bar': {
                  bgcolor: result.prediction === 1 ? 'error.main' : 'success.main',
                },
              }}
            />
          </Paper>
        )}
      </Paper>
    </Container>
  );
}

export default App;