import Foundation
import WidgetKit

@objc(SharedStorage)
class SharedStorage: NSObject {
  
  @objc(set:)
  func set(message: String) {
    if let userDefaults = UserDefaults(suiteName: "group.com.widgetdemo") {
      userDefaults.set(message, forKey: "appData")
      if #available(iOS 14.0, *) {
        WidgetCenter.shared.reloadAllTimelines()
      }
    }
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
