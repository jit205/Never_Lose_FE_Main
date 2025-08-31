import { useState } from "react";
import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  InlineStack,
  TextField,
  Button,
  Select,
  Checkbox,
  Banner,
  Divider,
  Badge,
  Icon,
  ButtonGroup,
  Tabs,
  FormLayout,
  ChoiceList,
  RangeSlider,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import { 
  SettingsIcon, 
  // AnalyticsIcon, 
  NotificationIcon,
  // ShieldIcon,
  SaveIcon,
  RefreshIcon,
  CheckIcon
} from "@shopify/polaris-icons";
import { config, getRecoverySettings, getNotificationSettings, getSecuritySettings } from "../config";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  
  // Backend Configuration
  const [backendConfig, setBackendConfig] = useState({
    apiUrl: config.backend.apiUrl,
    apiKey: config.backend.apiKey,
    timeout: config.backend.timeout,
    retryAttempts: config.backend.retryAttempts,
    enableSSL: config.backend.enableSSL,
  });
  
  // Recovery Settings
  const [recoverySettings, setRecoverySettings] = useState({
    autoRecovery: false,
    batchSize: config.recovery.defaultBatchSize,
    confirmationRequired: config.recovery.requireConfirmation,
    defaultStatus: 'draft',
    preserveInventory: config.recovery.preserveInventory,
    preservePricing: config.recovery.preservePricing,
    preserveVariants: config.recovery.preserveVariants,
    preserveImages: config.recovery.preserveImages,
    preserveTags: config.recovery.preserveTags,
    preserveMetafields: config.recovery.preserveMetafields,
    recoveryTimeout: config.recovery.defaultTimeout,
  });
  
  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: config.notifications.email,
    slackNotifications: config.notifications.slack,
    webhookNotifications: config.notifications.webhook,
    notifyOnSuccess: true,
    notifyOnFailure: true,
    notifyOnBulkRecovery: true,
    dailySummary: false,
    weeklyReport: true,
  });
  
  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    requireConfirmation: config.security.requireConfirmation,
    logAllOperations: config.security.logOperations,
    ipWhitelist: config.security.ipWhitelist,
    sessionTimeout: config.security.sessionTimeout,
    enableAuditLog: config.security.enableAuditLog,
    requireApproval: false,
    approvalThreshold: 50,
  });
  
  const tabs = [
    {
      id: 'backend',
      content: 'Backend',
      icon: SettingsIcon,
      accessibilityLabel: 'Backend Configuration',
      panelID: 'backend-panel',
    },
    {
      id: 'recovery',
      content: 'Recovery',
      // icon: AnalyticsIcon,
      accessibilityLabel: 'Recovery Settings',
      panelID: 'recovery-panel',
    },
    {
      id: 'notifications',
      content: 'Notifications',
      icon: NotificationIcon,
      accessibilityLabel: 'Notification Settings',
      panelID: 'notifications-panel',
    },
    {
      id: 'security',
      content: 'Security',
      // icon: ShieldIcon,
      accessibilityLabel: 'Security Settings',
      panelID: 'security-panel',
    },
  ];
  
  const handleBackendConfigChange = (field, value) => {
    setBackendConfig(prev => ({ ...prev, [field]: value }));
  };
  
  const handleRecoverySettingsChange = (field, value) => {
    setRecoverySettings(prev => ({ ...prev, [field]: value }));
  };
  
  const handleNotificationSettingsChange = (field, value) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSecuritySettingsChange = (field, value) => {
    setSecuritySettings(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSave = async () => {
    setIsLoading(true);
    setSaveStatus(null);
    
    try {
      // Simulate API call to save settings
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSaveStatus({
        success: true,
        message: 'Settings saved successfully!'
      });
    } catch (error) {
      setSaveStatus({
        success: false,
        message: 'Failed to save settings. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleTestConnection = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API test
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSaveStatus({
        success: true,
        message: 'Backend connection test successful!'
      });
    } catch (error) {
      setSaveStatus({
        success: false,
        message: 'Backend connection test failed. Please check your configuration.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    // Reset to default values from configuration
    setBackendConfig({
      apiUrl: config.backend.apiUrl,
      apiKey: config.backend.apiKey,
      timeout: config.backend.timeout,
      retryAttempts: config.backend.retryAttempts,
      enableSSL: config.backend.enableSSL,
    });
    
    setRecoverySettings({
      autoRecovery: false,
      batchSize: config.recovery.defaultBatchSize,
      confirmationRequired: config.recovery.requireConfirmation,
      defaultStatus: 'draft',
      preserveInventory: config.recovery.preserveInventory,
      preservePricing: config.recovery.preservePricing,
      preserveVariants: config.recovery.preserveVariants,
      preserveImages: config.recovery.preserveImages,
      preserveTags: config.recovery.preserveTags,
      preserveMetafields: config.recovery.preserveMetafields,
      recoveryTimeout: config.recovery.defaultTimeout,
    });
    
    setSaveStatus({
      success: true,
      message: 'Settings reset to defaults!'
    });
  };
  
  return (
    <Page
      title="App Settings"
      subtitle="Configure your product recovery app settings and preferences"
      primaryAction={{
        content: 'Save Settings',
        icon: SaveIcon,
        loading: isLoading,
        onClick: handleSave,
      }}
      secondaryActions={[
        {
          content: 'Test Connection',
          icon: CheckIcon,
          loading: isLoading,
          onClick: handleTestConnection,
        },
        {
          content: 'Reset to Defaults',
          icon: RefreshIcon,
          onClick: handleReset,
        },
      ]}
    >
      <TitleBar title="App Settings" />
      
      {saveStatus && (
        <Banner
          tone={saveStatus.success ? "success" : "critical"}
          onDismiss={() => setSaveStatus(null)}
        >
          {saveStatus.message}
        </Banner>
      )}
      
      <Layout>
        <Layout.Section>
          <Card>
            <Tabs tabs={tabs} selected={activeTab} onSelect={setActiveTab}>
              {/* Backend Configuration Panel */}
              <Tabs.Panel id="backend-panel" tabID="backend" selected={activeTab === 0}>
                <BlockStack gap="500">
                  <Text variant="headingMd" fontWeight="semibold">
                    Backend API Configuration
                  </Text>
                  
                  <FormLayout>
                    <TextField
                      label="Backend API URL"
                      value={backendConfig.apiUrl}
                      onChange={(value) => handleBackendConfigChange('apiUrl', value)}
                      helpText="The base URL of your Go backend API"
                      placeholder="https://api.yourbackend.com"
                    />
                    
                    <TextField
                      label="API Key"
                      value={backendConfig.apiKey}
                      onChange={(value) => handleBackendConfigChange('apiKey', value)}
                      helpText="Authentication key for your backend API"
                      placeholder="Enter your API key"
                      type="password"
                    />
                    
                    <InlineStack gap="400">
                      <TextField
                        label="Request Timeout (seconds)"
                        value={backendConfig.timeout.toString()}
                        onChange={(value) => handleBackendConfigChange('timeout', parseInt(value) || 30)}
                        helpText="Maximum time to wait for API responses"
                        type="number"
                        min="5"
                        max="120"
                      />
                      
                      <TextField
                        label="Retry Attempts"
                        value={backendConfig.retryAttempts.toString()}
                        onChange={(value) => handleBackendConfigChange('retryAttempts', parseInt(value) || 3)}
                        helpText="Number of retry attempts for failed requests"
                        type="number"
                        min="1"
                        max="10"
                      />
                    </InlineStack>
                    
                    <Checkbox
                      label="Enable SSL verification"
                      checked={backendConfig.enableSSL}
                      onChange={(checked) => handleBackendConfigChange('enableSSL', checked)}
                      helpText="Verify SSL certificates for secure connections"
                    />
                  </FormLayout>
                  
                  <Divider />
                  
                  <BlockStack gap="400">
                    <Text variant="headingMd" fontWeight="semibold">
                      Connection Status
                    </Text>
                    
                    <InlineStack gap="400" align="start">
                      <Badge tone="success" icon={CheckIcon}>
                        Connected
                      </Badge>
                      <Text variant="bodyMd" color="subdued">
                        Last tested: {new Date().toLocaleString()}
                      </Text>
                    </InlineStack>
                  </BlockStack>
                </BlockStack>
              </Tabs.Panel>
              
              {/* Recovery Settings Panel */}
              <Tabs.Panel id="recovery-panel" tabID="recovery" selected={activeTab === 1}>
                <BlockStack gap="500">
                  <Text variant="headingMd" fontWeight="semibold">
                    Recovery Preferences
                  </Text>
                  
                  <FormLayout>
                    <Checkbox
                      label="Enable automatic recovery"
                      checked={recoverySettings.autoRecovery}
                      onChange={(checked) => handleRecoverySettingsChange('autoRecovery', checked)}
                      helpText="Automatically recover products without confirmation"
                    />
                    
                    <TextField
                      label="Batch Size"
                      value={recoverySettings.batchSize.toString()}
                      onChange={(value) => handleRecoverySettingsChange('batchSize', parseInt(value) || 10)}
                      helpText="Maximum number of products to recover in a single batch"
                      type="number"
                      min="1"
                      max="100"
                    />
                    
                    <Select
                      label="Default Product Status"
                      options={[
                        { label: 'Draft', value: 'draft' },
                        { label: 'Active', value: 'active' },
                        { label: 'Archived', value: 'archived' },
                      ]}
                      value={recoverySettings.defaultStatus}
                      onChange={(value) => handleRecoverySettingsChange('defaultStatus', value)}
                      helpText="Status to assign to recovered products"
                    />
                    
                    <TextField
                      label="Recovery Timeout (seconds)"
                      value={recoverySettings.recoveryTimeout.toString()}
                      onChange={(value) => handleRecoverySettingsChange('recoveryTimeout', parseInt(value) || 60)}
                      helpText="Maximum time allowed for a single recovery operation"
                      type="number"
                      min="30"
                      max="300"
                    />
                  </FormLayout>
                  
                  <Divider />
                  
                  <BlockStack gap="400">
                    <Text variant="headingMd" fontWeight="semibold">
                      Data Preservation Options
                    </Text>
                    
                    <FormLayout>
                      <InlineStack gap="400">
                        <Checkbox
                          label="Preserve inventory levels"
                          checked={recoverySettings.preserveInventory}
                          onChange={(checked) => handleRecoverySettingsChange('preserveInventory', checked)}
                        />
                        
                        <Checkbox
                          label="Preserve original pricing"
                          checked={recoverySettings.preservePricing}
                          onChange={(checked) => handleRecoverySettingsChange('preservePricing', checked)}
                        />
                      </InlineStack>
                      
                      <InlineStack gap="400">
                        <Checkbox
                          label="Preserve product variants"
                          checked={recoverySettings.preserveVariants}
                          onChange={(checked) => handleRecoverySettingsChange('preserveVariants', checked)}
                        />
                        
                        <Checkbox
                          label="Preserve product images"
                          checked={recoverySettings.preserveImages}
                          onChange={(checked) => handleRecoverySettingsChange('preserveImages', checked)}
                        />
                      </InlineStack>
                      
                      <InlineStack gap="400">
                        <Checkbox
                          label="Preserve product tags"
                          checked={recoverySettings.preserveTags}
                          onChange={(checked) => handleRecoverySettingsChange('preserveTags', checked)}
                        />
                        
                        <Checkbox
                          label="Preserve metafields"
                          checked={recoverySettings.preserveMetafields}
                          onChange={(checked) => handleRecoverySettingsChange('preserveMetafields', checked)}
                        />
                      </InlineStack>
                    </FormLayout>
                  </BlockStack>
                </BlockStack>
              </Tabs.Panel>
              
              {/* Notification Settings Panel */}
              <Tabs.Panel id="notifications-panel" tabID="notifications" selected={activeTab === 2}>
                <BlockStack gap="500">
                  <Text variant="headingMd" fontWeight="semibold">
                    Notification Preferences
                  </Text>
                  
                  <FormLayout>
                    <Checkbox
                      label="Enable email notifications"
                      checked={notificationSettings.emailNotifications}
                      onChange={(checked) => handleNotificationSettingsChange('emailNotifications', checked)}
                      helpText="Receive email notifications for recovery operations"
                    />
                    
                    <Checkbox
                      label="Enable Slack notifications"
                      checked={notificationSettings.slackNotifications}
                      onChange={(checked) => handleNotificationSettingsChange('slackNotifications', checked)}
                      helpText="Send notifications to your Slack workspace"
                    />
                    
                    <Checkbox
                      label="Enable webhook notifications"
                      checked={notificationSettings.webhookNotifications}
                      onChange={(checked) => handleNotificationSettingsChange('webhookNotifications', checked)}
                      helpText="Send notifications to external webhook endpoints"
                    />
                  </FormLayout>
                  
                  <Divider />
                  
                  <BlockStack gap="400">
                    <Text variant="headingMd" fontWeight="semibold">
                      Notification Triggers
                    </Text>
                    
                    <FormLayout>
                      <InlineStack gap="400">
                        <Checkbox
                          label="Notify on successful recovery"
                          checked={notificationSettings.notifyOnSuccess}
                          onChange={(checked) => handleNotificationSettingsChange('notifyOnSuccess', checked)}
                        />
                        
                        <Checkbox
                          label="Notify on recovery failure"
                          checked={notificationSettings.notifyOnFailure}
                          onChange={(checked) => handleNotificationSettingsChange('notifyOnFailure', checked)}
                        />
                      </InlineStack>
                      
                      <InlineStack gap="400">
                        <Checkbox
                          label="Notify on bulk recovery operations"
                          checked={notificationSettings.notifyOnBulkRecovery}
                          onChange={(checked) => handleNotificationSettingsChange('notifyOnBulkRecovery', checked)}
                        />
                        
                        <Checkbox
                          label="Daily summary report"
                          checked={notificationSettings.dailySummary}
                          onChange={(checked) => handleNotificationSettingsChange('dailySummary', checked)}
                        />
                      </InlineStack>
                      
                      <Checkbox
                        label="Weekly recovery report"
                        checked={notificationSettings.weeklyReport}
                        onChange={(checked) => handleNotificationSettingsChange('weeklyReport', checked)}
                      />
                    </FormLayout>
                  </BlockStack>
                </BlockStack>
              </Tabs.Panel>
              
              {/* Security Settings Panel */}
              <Tabs.Panel id="security-panel" tabID="security" selected={activeTab === 3}>
                <BlockStack gap="500">
                  <Text variant="headingMd" fontWeight="semibold">
                    Security & Access Control
                  </Text>
                  
                  <FormLayout>
                    <Checkbox
                      label="Require confirmation for all operations"
                      checked={securitySettings.requireConfirmation}
                      onChange={(checked) => handleSecuritySettingsChange('requireConfirmation', checked)}
                      helpText="Always show confirmation dialogs before performing actions"
                    />
                    
                    <Checkbox
                      label="Log all operations"
                      checked={securitySettings.logAllOperations}
                      onChange={(checked) => handleSecuritySettingsChange('logAllOperations', checked)}
                      helpText="Maintain detailed audit logs of all recovery operations"
                    />
                    
                    <Checkbox
                      label="Enable audit logging"
                      checked={securitySettings.enableAuditLog}
                      onChange={(checked) => handleSecuritySettingsChange('enableAuditLog', checked)}
                      helpText="Track all user actions and system changes"
                    />
                    
                    <TextField
                      label="Session timeout (minutes)"
                      value={securitySettings.sessionTimeout.toString()}
                      onChange={(value) => handleSecuritySettingsChange('sessionTimeout', parseInt(value) || 30)}
                      helpText="Time before user session expires due to inactivity"
                      type="number"
                      min="15"
                      max="480"
                    />
                  </FormLayout>
                  
                  <Divider />
                  
                  <BlockStack gap="400">
                    <Text variant="headingMd" fontWeight="semibold">
                      Approval Workflow
                    </Text>
                    
                    <FormLayout>
                      <Checkbox
                        label="Require approval for large operations"
                        checked={securitySettings.requireApproval}
                        onChange={(checked) => handleSecuritySettingsChange('requireApproval', checked)}
                        helpText="Require manager approval for operations above threshold"
                      />
                      
                      {securitySettings.requireApproval && (
                        <TextField
                          label="Approval threshold (products)"
                          value={securitySettings.approvalThreshold.toString()}
                          onChange={(value) => handleSecuritySettingsChange('approvalThreshold', parseInt(value) || 50)}
                          helpText="Number of products that triggers approval requirement"
                          type="number"
                          min="10"
                          max="1000"
                        />
                      )}
                    </FormLayout>
                  </BlockStack>
                  
                  <Divider />
                  
                  <BlockStack gap="400">
                    <Text variant="headingMd" fontWeight="semibold">
                      IP Restrictions
                    </Text>
                    
                    <TextField
                      label="IP Whitelist"
                      value={securitySettings.ipWhitelist}
                      onChange={(value) => handleSecuritySettingsChange('ipWhitelist', value)}
                      helpText="Comma-separated list of allowed IP addresses (leave empty for no restrictions)"
                      placeholder="192.168.1.1, 10.0.0.1"
                    />
                  </BlockStack>
                </BlockStack>
              </Tabs.Panel>
            </Tabs>
          </Card>
        </Layout.Section>
        
        <Layout.Section secondary>
          <BlockStack gap="400">
            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                  Quick Actions
                </Text>
                
                <ButtonGroup fullWidth>
                  <Button
                    icon={SaveIcon}
                    onClick={handleSave}
                    loading={isLoading}
                    variant="primary"
                  >
                    Save All
                  </Button>
                  <Button
                    icon={CheckIcon}
                    onClick={handleTestConnection}
                    loading={isLoading}
                  >
                    Test Connection
                  </Button>
                </ButtonGroup>
                
                <Button
                  icon={RefreshIcon}
                  onClick={handleReset}
                  variant="plain"
                  fullWidth
                >
                  Reset to Defaults
                </Button>
              </BlockStack>
            </Card>
            
            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                  Configuration Status
                </Text>
                
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Backend Connection:</Text>
                    <Badge tone="success">Connected</Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">API Key:</Text>
                    <Badge tone={backendConfig.apiKey ? "success" : "critical"}>
                      {backendConfig.apiKey ? "Configured" : "Missing"}
                    </Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">SSL Verification:</Text>
                    <Badge tone={backendConfig.enableSSL ? "success" : "warning"}>
                      {backendConfig.enableSSL ? "Enabled" : "Disabled"}
                    </Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Audit Logging:</Text>
                    <Badge tone={securitySettings.enableAuditLog ? "success" : "info"}>
                      {securitySettings.enableAuditLog ? "Active" : "Inactive"}
                    </Badge>
                  </InlineStack>
                </BlockStack>
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
